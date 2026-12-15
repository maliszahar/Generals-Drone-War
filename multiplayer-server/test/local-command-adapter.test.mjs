import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const code=await readFile(new URL('../../Generals-3D-RTS-Windows/app/assets/battle-command-adapter.js',import.meta.url),'utf8');
const {createLocalCommandAdapter}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));

test('local command adapter binds ownership and validates before calling real game methods',()=>{
 const calls=[], own={id:1,team:'player',kind:'t64bv',isCrane:false,alive:true}, foe={id:2,team:'enemy',kind:'t64bv',isCrane:false,alive:true};
 const u={units:[own,foe],issueMoveOrder:(...v)=>calls.push(['move',...v]),issueAttackTarget:(...v)=>calls.push(['attack',...v]),issueStopOrder:(...v)=>calls.push(['stop',...v])};
 const b={buildings:[{id:1,team:'enemy',kind:'building',alive:true}]},state={ready:true,paused:false,ended:false};
 const player=createLocalCommandAdapter({units:u,buildings:b,state,team:'player',mapSize:600});
 assert.equal(player.execute({type:'move',units:['unit:1','unit:2'],x:1,z:1}).code,'NOT_OWNER');
 assert.equal(player.execute({type:'move',units:['unit:1'],x:1,z:NaN}).code,'BAD_DESTINATION');
 assert.equal(player.execute({type:'move',units:['unit:1'],x:999,z:0}).code,'BAD_DESTINATION');
 assert.equal(player.execute({type:'move',units:['unit:1','unit:1'],x:1,z:0}).code,'BAD_UNITS');
 assert.equal(player.execute({type:'attack',units:['unit:1'],target:'unit:1'}).code,'BAD_TARGET');assert.equal(calls.length,0);
 assert(player.execute({type:'move',units:['unit:1'],x:20,z:30}).ok);assert.equal(calls[0][0],'move');assert.equal(calls[0][1][0],own);
 assert(player.execute({type:'attack',units:['unit:1'],target:'building:1'}).ok);assert.equal(calls[1][2],b.buildings[0]);
 assert(player.execute({type:'stop',units:['unit:1']}).ok);assert.equal(calls[2][0],'stop');
 state.paused=true;assert.equal(player.execute({type:'stop',units:['unit:1']}).code,'NOT_PLAYING');
 assert.throws(()=>createLocalCommandAdapter({units:u,buildings:b,state,team:'third',mapSize:600}));
});
