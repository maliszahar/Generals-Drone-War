import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const code=await readFile(new URL('../../Generals-3D-RTS-Windows/app/assets/battle-snapshot.js',import.meta.url),'utf8');
const {createLocalBattleSnapshot}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));

test('local game diagnostics provide independent serializable state and distinguish ids',()=>{
 const tank={id:1,team:'player',kind:'t64bv',isCrane:false,x:10,z:20,heading:0,hp:50,maxHp:100,alive:true,path:[{x:11,z:22}],fireCooldown:1};
 const building={id:1,team:'enemy',kind:'building',type:'barracks',x:15,z:20,rotationY:0,hp:100,maxHp:100,alive:true,queueList:['akm'],buildProgress:2};
 tank.target=building;building.nonserializable=building;
 const managers={units:{units:[tank]},buildings:{buildings:[building],economy:{player:200,enemy:300},loanCooldown:{player:0,enemy:1},t64TechLevel:0},state:{matchTime:7,paused:false,ended:false},mapSize:598};
 const snapshot=createLocalBattleSnapshot(managers);
 assert.equal(snapshot.units[0].id,'unit:1');assert.equal(snapshot.buildings[0].id,'building:1');assert.equal(snapshot.units[0].target,'building:1');
 assert.equal(snapshot.economy.player,200);assert.deepEqual(snapshot.buildings[0].queue,['akm']);assert.doesNotThrow(()=>JSON.stringify(snapshot));
 snapshot.units[0].path[0].x=-100;snapshot.buildings[0].queue.push('bad');assert.equal(tank.path[0].x,11);assert.deepEqual(building.queueList,['akm']);
 assert.throws(()=>createLocalBattleSnapshot({}));
});
