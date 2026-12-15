import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { WebSocketServer, WebSocket } from 'ws';
import { createBattleCore } from '../battle-core.mjs';

// A test-only transport: intentionally not the lobby, not a shippable battle server.
// The test assigns actor identities on the server, never from command payloads.
test('two clients see a single tick state; another player cannot issue your orders', async () => {
  const battle=createBattleCore({players:[{id:'a',team:1},{id:'b',team:2}],units:[{id:'a1',owner:'a',type:'scout',x:0,z:0},{id:'b1',owner:'b',type:'tank',x:40,z:0}]});
  const http=createServer(), wss=new WebSocketServer({server:http});
  wss.on('connection',(ws,req)=>{
    const actor=req.url==='/a'?'a':req.url==='/b'?'b':null;
    if(!actor){ws.close();return}
    ws.on('message',raw=>{const msg=JSON.parse(raw);if(msg.type==='snapshot'){ws.send(JSON.stringify({type:'snapshot',state:battle.snapshot()}));return}
      const result=battle.command(actor,msg.command);ws.send(JSON.stringify({type:'result',...result}));});
  });
  await new Promise(r=>http.listen(0,'127.0.0.1',r));const port=http.address().port;
  function client(path){return new Promise((resolve,reject)=>{const ws=new WebSocket(`ws://127.0.0.1:${port}/${path}`),queue=[],waiters=[];ws.on('message',raw=>{const msg=JSON.parse(raw),waiter=waiters.shift();if(waiter)waiter(msg);else queue.push(msg)});ws.once('open',()=>resolve({ws,send:m=>ws.send(JSON.stringify(m)),next:()=>queue.length?Promise.resolve(queue.shift()):new Promise(r=>waiters.push(r))}));ws.once('error',reject)})}
  try{
    const a=await client('a'),b=await client('b');
    a.send({type:'command',command:{type:'move',units:['a1'],x:20,z:0}});assert.equal((await a.next()).ok,true);
    b.send({type:'command',actor:'a',command:{type:'move',units:['a1'],x:-20,z:0}});assert.equal((await b.next()).code,'NOT_OWNER');
    for(let i=0;i<12;i++)battle.advance();
    a.send({type:'snapshot'});b.send({type:'snapshot'});const s1=(await a.next()).state,s2=(await b.next()).state;
    assert.deepEqual(s1,s2);assert(s1.units.find(u=>u.id==='a1').x>0);
    // Simulate a reconnect to the test transport and request a fresh server snapshot.
    b.ws.terminate();const reconnected=await client('b');reconnected.send({type:'snapshot'});assert.deepEqual((await reconnected.next()).state,s1);
    a.ws.terminate();reconnected.ws.terminate();
  } finally { for(const ws of wss.clients)ws.terminate();await new Promise(r=>wss.close(r));await new Promise(r=>http.close(r)); }
});
