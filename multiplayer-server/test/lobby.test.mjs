import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WebSocket } from 'ws';
import { createLobbyServer } from '../server.mjs';

async function client(url) {
  const ws = new WebSocket(url), queue = [], waiting = [];
  ws.on('message', data => {
    const msg = JSON.parse(data.toString());
    const pos = waiting.findIndex(w => w.test(msg));
    if (pos < 0) queue.push(msg); else { const [w] = waiting.splice(pos, 1); clearTimeout(w.timer); w.resolve(msg); }
  });
  await new Promise((resolve, reject) => { ws.once('open', resolve); ws.once('error', reject); });
  return { ws, send: msg => ws.send(JSON.stringify(msg)), next: (type, filter = () => true) => new Promise((resolve, reject) => {
    const test = m => m.type === type && filter(m), i = queue.findIndex(test);
    if (i >= 0) { resolve(queue.splice(i, 1)[0]); return; }
    const waiter = { test, resolve, timer: setTimeout(() => { const j = waiting.indexOf(waiter); if (j >= 0) waiting.splice(j, 1); reject(new Error(`Timed out waiting for ${type}`)); }, 3000) };
    waiting.push(waiter);
  }) };
}

test('lobby enforces room limits and validates match start request', async () => {
  const app = createLobbyServer();
  await new Promise(resolve => app.server.listen(0, '127.0.0.1', resolve));
  const port = app.server.address().port, url = `ws://127.0.0.1:${port}/lobby`;
  try {
    const health = await fetch(`http://127.0.0.1:${port}/health`).then(r => r.json());
    assert.equal(health.onlineMatches, true);
    assert.equal(health.mode, 'lan-host-authoritative');
    const [a,b,c,d] = await Promise.all([client(url),client(url),client(url),client(url)]);
    assert.equal((await a.next('hello')).gameplayAvailable, true);
    a.send({type:'create',name:'Гравець 1'});
    const joined = await a.next('joined');
    const first = await a.next('room', r => r.players.length === 1);
    assert.equal(first.host, joined.id); assert.equal(first.mode, 'lan-host-authoritative');
    a.send({type:'start'}); assert.equal((await a.next('error')).code, 'NEED_PLAYERS');
    b.send({type:'join',code:joined.code,name:'Гравець 2'}); await b.next('joined');
    await a.next('room', r => r.players.length === 2);
    c.send({type:'join',code:joined.code.toLowerCase(),name:'Гравець 3'}); await c.next('joined');
    const full = await a.next('room', r => r.players.length === 3);
    assert.equal(full.gameplayAvailable, true); assert.equal(full.maxPlayers,6);
    for(let i=0;i<3;i++) {a.send({type:'bot_add'});await a.next('room',r=>r.bots.length===i+1);}
    d.send({type:'join',code:joined.code,name:'Четвертий'}); assert.equal((await d.next('error')).code,'FULL');
    b.send({type:'start'}); assert.equal((await b.next('error')).code,'NOT_HOST');
    a.send({type:'start'}); assert.equal((await a.next('error')).code,'NEED_READY');
    a.send({type:'orders',team:'enemy'}); assert.equal((await a.next('error')).code,'UNKNOWN_TYPE');
    a.send({type:'leave'}); await a.next('left'); a.ws.close();
    const remaining = await b.next('room', r => r.players.length === 2);
    assert.equal(remaining.host, remaining.players[0].id);
    b.send({type:'leave'}); await b.next('left');
    c.send({type:'leave'}); await c.next('left');
    assert.equal(app.rooms.size,0);
    for (const x of [b,c,d]) x.ws.close();
  } finally { await app.close(); }
});

test('bad room inputs rejected without joining', async () => {
  const app = createLobbyServer({maxRooms:1});
  await new Promise(resolve => app.server.listen(0,'127.0.0.1',resolve));
  try {
    const url=`ws://127.0.0.1:${app.server.address().port}/lobby`,a=await client(url),b=await client(url);
    a.send({type:'create',name:''}); assert.equal((await a.next('error')).code,'BAD_NAME');
    a.send({type:'join',name:'A',code:'not a code'}); assert.equal((await a.next('error')).code,'NOT_FOUND');
    a.send({type:'create',name:'A'}); await a.next('joined');
    a.send({type:'create',name:'Again'}); assert.equal((await a.next('error')).code,'ALREADY_IN_ROOM');
    b.send({type:'create',name:'B'}); assert.equal((await b.next('error')).code,'CAPACITY');
    a.ws.close();b.ws.close();
  } finally { await app.close(); }
});

test('optional password protects room, wrong or missing password does not join', async () => {
  const app=createLobbyServer(); await new Promise(resolve=>app.server.listen(0,'127.0.0.1',resolve));
  try {
    const url=`ws://127.0.0.1:${app.server.address().port}/lobby`, a=await client(url), b=await client(url);
    a.send({type:'create',name:'Host',password:'таємниця'}); const joined=await a.next('joined');
    assert.ok(Array.isArray(joined.addresses));
    const snapshot=await a.next('room'); assert.ok(!JSON.stringify(snapshot).includes('таємниця'));
    b.send({type:'join',name:'Guest',code:joined.code}); assert.equal((await b.next('error')).code,'PASSWORD_REQUIRED');
    b.send({type:'join',name:'Guest',code:joined.code,password:'wrong'}); assert.equal((await b.next('error')).code,'PASSWORD_REQUIRED');
    b.send({type:'join',name:'Guest',code:joined.code,password:'таємниця'}); await b.next('joined');
    assert.equal((await a.next('room', r=>r.players.length===2)).players.length,2);
    a.ws.close(); b.ws.close();
  } finally { await app.close(); }
});

test('positions are exclusive, configurable only by their owner, and teams are 1 to 6', async () => {
  const app=createLobbyServer();await new Promise(resolve=>app.server.listen(0,'127.0.0.1',resolve));
  try {
    const url=`ws://127.0.0.1:${app.server.address().port}/lobby`,a=await client(url),b=await client(url);
    a.send({type:'create',name:'A'});const joined=await a.next('joined');await a.next('room');
    b.send({type:'join',name:'B',code:joined.code});const bj=await b.next('joined');await a.next('room',r=>r.players.length===2);await b.next('room');
    a.send({type:'configure',position:1,team:6,army:'ukraine'});const first=await b.next('room',r=>r.players.some(p=>p.id===joined.id&&p.position===1));assert.equal(first.players.find(p=>p.id===joined.id).team,6);
    b.send({type:'configure',position:1});assert.equal((await b.next('error')).code,'POSITION_TAKEN');
    b.send({type:'configure',team:7});assert.equal((await b.next('error')).code,'BAD_TEAM');
    b.send({type:'configure',army:'russia'});assert.equal((await b.next('error')).code,'BAD_ARMY');
    b.send({type:'configure',position:2,team:6,id:joined.id});const updated=await a.next('room',r=>r.players.some(p=>p.id===bj.id&&p.position===2));assert.equal(updated.players.find(p=>p.id===joined.id).position,1);assert.equal(updated.players.find(p=>p.id===bj.id).team,6);
    a.send({type:'configure',position:3});await a.next('room',r=>r.players.some(p=>p.id===joined.id&&p.position===3));b.send({type:'configure',position:1});assert.equal((await b.next('room',r=>r.players.some(p=>p.id===bj.id&&p.position===1))).players.find(p=>p.id===joined.id).position,3);
    a.ws.close();b.ws.close();
  } finally { await app.close(); }
});

test('host manages bots, unique colors and positions, readiness resets', async () => {
 const app=createLobbyServer();await new Promise(r=>app.server.listen(0,'127.0.0.1',r));
 try{const url=`ws://127.0.0.1:${app.server.address().port}/lobby`,a=await client(url),b=await client(url);a.send({type:'create',name:'A'});const aId=(await a.next('joined'));await a.next('room');b.send({type:'join',name:'B',code:aId.code});const bId=await b.next('joined');await a.next('room',r=>r.players.length===2);await b.next('room');
 b.send({type:'bot_add'});assert.equal((await b.next('error')).code,'NOT_HOST');a.send({type:'configure',ready:true,position:1});await a.next('room',r=>r.players.find(p=>p.id===aId.id).ready);a.send({type:'bot_add'});let room=await b.next('room',r=>r.bots.length===1);let bot=room.bots[0];assert.equal(room.players.find(p=>p.id===aId.id).ready,false);assert.notEqual(bot.position,1);assert.equal(new Set([...room.players,bot].map(p=>p.color)).size,3);
 b.send({type:'bot_configure',id:bot.id,difficulty:'hard'});assert.equal((await b.next('error')).code,'NOT_HOST');a.send({type:'bot_configure',id:bot.id,position:1});assert.equal((await a.next('error')).code,'POSITION_TAKEN');a.send({type:'bot_configure',id:bot.id,team:2,difficulty:'hard'});room=await b.next('room',r=>r.bots[0]?.difficulty==='hard');assert.equal(room.bots[0].team,2);
 b.send({type:'configure',color:bot.color});assert.equal((await b.next('error')).code,'BAD_COLOR');for(let i=2;i<=4;i++){a.send({type:'bot_add'});await a.next('room',r=>r.bots.length===i)} const c=await client(url);c.send({type:'join',name:'C',code:aId.code});assert.equal((await c.next('error')).code,'FULL');a.send({type:'bot_remove',id:bot.id});await b.next('room',r=>r.bots.length===3);a.ws.close();b.ws.close();c.ws.close();
 }finally{await app.close()}
});

test('disconnected lobby player can resume reserved slot; token is private and room settings persist', async () => {
 const app=createLobbyServer({reconnectMs:800});await new Promise(r=>app.server.listen(0,'127.0.0.1',r));
 try{const url=`ws://127.0.0.1:${app.server.address().port}/lobby`,a=await client(url),b=await client(url);a.send({type:'create',name:'A',password:'test'});const aj=await a.next('joined');assert.match(aj.resumeToken,/^[a-f0-9]{64}$/);await a.next('room');b.send({type:'join',name:'B',code:aj.code,password:'test'});const bj=await b.next('joined');await a.next('room',r=>r.players.length===2);await b.next('room');b.send({type:'configure',position:2,team:5});await a.next('room',r=>r.players.some(p=>p.id===bj.id&&p.position===2));b.ws.close();const offline=await a.next('room',r=>r.players.some(p=>p.id===bj.id&&!p.connected));assert(!JSON.stringify(offline).includes(bj.resumeToken));
 const bad=await client(url);bad.send({type:'resume',code:aj.code,token:'0'.repeat(64)});assert.equal((await bad.next('error')).code,'RESUME_NOT_FOUND');const resumed=await client(url);resumed.send({type:'resume',code:aj.code,token:bj.resumeToken});assert.equal((await resumed.next('joined')).id,bj.id);let room=await a.next('room',r=>r.players.some(p=>p.id===bj.id&&p.connected));assert.equal(room.players.find(p=>p.id===bj.id).team,5);assert.equal(room.players.find(p=>p.id===bj.id).position,2);bad.send({type:'resume',code:aj.code,token:bj.resumeToken});assert.equal((await bad.next('error')).code,'RESUME_ACTIVE');resumed.send({type:'leave'});await resumed.next('left');bad.send({type:'resume',code:aj.code,token:bj.resumeToken});assert.equal((await bad.next('error')).code,'RESUME_NOT_FOUND');for(const x of [a,b,bad,resumed])x.ws.close();
 }finally{await app.close()}
});

test('reservation expires and frees a slot', async () => {
 const app=createLobbyServer({reconnectMs:40});await new Promise(r=>app.server.listen(0,'127.0.0.1',r));try{const url=`ws://127.0.0.1:${app.server.address().port}/lobby`,a=await client(url),b=await client(url);a.send({type:'create',name:'A'});const aj=await a.next('joined');await a.next('room');b.send({type:'join',code:aj.code,name:'B'});const bj=await b.next('joined');await a.next('room',r=>r.players.length===2);b.ws.close();await a.next('room',r=>r.players.length===1);const c=await client(url);c.send({type:'resume',code:aj.code,token:bj.resumeToken});assert.equal((await c.next('error')).code,'RESUME_NOT_FOUND');for(const x of [a,b,c])x.ws.close();}finally{await app.close()}
});

test('host is reserved while offline and transfers only after expiry', async () => {
 const app=createLobbyServer({reconnectMs:100});await new Promise(r=>app.server.listen(0,'127.0.0.1',r));
 try{const url=`ws://127.0.0.1:${app.server.address().port}/lobby`,a=await client(url),b=await client(url);a.send({type:'create',name:'A'});const aj=await a.next('joined');await a.next('room');b.send({type:'join',name:'B',code:aj.code});const bj=await b.next('joined');await b.next('room',r=>r.players.length===2);a.ws.close();let offline=await b.next('room',r=>r.players.some(p=>p.id===aj.id&&!p.connected));assert.equal(offline.host,aj.id);b.send({type:'bot_add'});assert.equal((await b.next('error')).code,'NOT_HOST');let expired=await b.next('room',r=>r.players.length===1);assert.equal(expired.host,bj.id);b.ws.close();}finally{await app.close()}
});

test('four bots allowed for future six-player rooms; current map still has three positions', async () => {
 const app=createLobbyServer();await new Promise(r=>app.server.listen(0,'127.0.0.1',r));try{const url=`ws://127.0.0.1:${app.server.address().port}/lobby`,a=await client(url);a.send({type:'create',name:'A'});await a.next('joined');await a.next('room');let room;for(let i=1;i<=4;i++){a.send({type:'bot_add'});room=await a.next('room',r=>r.bots.length===i)}assert.equal(room.maxPlayers,6);assert.equal(room.maxBots,4);assert.equal(room.positionsAvailable,3);assert.equal(room.bots.filter(b=>b.position===null).length,1);assert.equal(new Set(room.bots.map(b=>b.color)).size,4);a.send({type:'bot_add'});assert.equal((await a.next('error')).code,'BOT_LIMIT');a.send({type:'configure',position:4});assert.equal((await a.next('error')).code,'BAD_POSITION');a.ws.close()}finally{await app.close()}
});

test('real packaged lobby rejects experimental bridge messages by default', async () => {
 const app=createLobbyServer();await new Promise(r=>app.server.listen(0,'127.0.0.1',r));try{const a=await client(`ws://127.0.0.1:${app.server.address().port}/lobby`);a.send({type:'create',name:'A'});await a.next('joined');a.send({type:'debug_bridge_begin'});assert.equal((await a.next('error')).code,'UNKNOWN_TYPE');a.ws.close()}finally{await app.close()}
});

test('test-only bridge binds guest command role and forwards only host snapshots', async () => {
 const app=createLobbyServer({allowExperimentalBridge:true});await new Promise(r=>app.server.listen(0,'127.0.0.1',r));
 try{const url=`ws://127.0.0.1:${app.server.address().port}/lobby`,a=await client(url),b=await client(url);a.send({type:'create',name:'A'});const room=await a.next('joined');b.send({type:'join',name:'B',code:room.code});await b.next('joined');
 b.send({type:'debug_bridge_begin'});assert.equal((await b.next('error')).code,'NOT_HOST');a.send({type:'debug_bridge_begin'});assert.equal((await a.next('debug_bridge_ready')).role,'host');assert.equal((await b.next('debug_bridge_ready')).role,'guest');
 b.send({type:'debug_bridge_snapshot',snapshot:{}});assert.equal((await b.next('error')).code,'NOT_HOST');
 a.send({type:'debug_bridge_snapshot',snapshot:{version:1,purpose:'local-diagnostics-only',units:[],buildings:[]}});assert.equal((await b.next('debug_bridge_snapshot')).snapshot.version,1);
 b.send({type:'debug_bridge_command',role:'player',command:{type:'move',units:['unit:12'],x:8,z:9,role:'player'}});const cmd=await a.next('debug_bridge_command');assert.equal(cmd.role,'enemy');assert.equal(cmd.command.role,undefined);
 b.send({type:'debug_bridge_command',command:{type:'move',units:['unit:12','unit:12'],x:8,z:9}});assert.equal((await b.next('error')).code,'BAD_COMMAND');
 a.send({type:'debug_bridge_command',command:{type:'stop',units:['unit:12']}});assert.equal((await a.next('error')).code,'NOT_GUEST');
 b.ws.close();await a.next('debug_bridge_closed');a.send({type:'debug_bridge_snapshot',snapshot:{version:1,purpose:'local-diagnostics-only',units:[],buildings:[]}});assert.equal((await a.next('error')).code,'NO_TEST_BRIDGE');a.ws.close();
 }finally{await app.close()}
});
