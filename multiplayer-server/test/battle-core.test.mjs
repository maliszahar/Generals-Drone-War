import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createBattleCore } from '../battle-core.mjs';

const fixture = () => createBattleCore({ players: [{id:'a',team:1},{id:'b',team:2},{id:'c',team:1}], units: [
  {id:'a1',owner:'a',type:'scout',x:0,z:0},{id:'a2',owner:'a',type:'tank',x:5,z:0},
  {id:'b1',owner:'b',type:'tank',x:80,z:0},{id:'c1',owner:'c',type:'tank',x:0,z:30},
] });

test('commands are authorized, checked atomically and bounded', () => {
  const b=fixture(), before=b.snapshot();
  assert.equal(b.command('a',{type:'move',units:['a1','b1'],x:1,z:2}).code,'NOT_OWNER');
  assert.equal(b.command('a',{type:'move',units:['a1'],x:Infinity,z:0}).code,'BAD_DESTINATION');
  assert.equal(b.command('a',{type:'move',units:['a1'],x:999999,z:0}).code,'BAD_DESTINATION');
  assert.equal(b.command('a',{type:'attack',units:['a1'],target:'c1'}).code,'BAD_TARGET');
  assert.equal(b.command('a',{type:'move',units:['a1','a1'],x:2,z:0}).code,'BAD_UNITS');
  assert.deepEqual(b.snapshot(),before);
  assert.equal(b.command('a',{type:'move',units:['a1','a2'],x:20,z:0}).ok,true);
  for(let i=0;i<60;i++)b.advance();
  const s=b.snapshot();assert.equal(s.tick,60);assert.equal(s.units.find(u=>u.id==='a1').x,20);assert.equal(s.units.find(u=>u.id==='a2').x,20);
});

test('one fixed-tick state supplies identical isolated views to clients and survives snapshot mutation', () => {
  const battle=fixture(); battle.command('a',{type:'attack',units:['a1','a2'],target:'b1'});battle.command('b',{type:'attack',units:['b1'],target:'a1'});
  for(let i=0;i<80;i++)battle.advance();
  const first=battle.snapshot(), second=battle.snapshot();assert.deepEqual(first,second);
  first.units[0].hp=-1;first.units[1].order={type:'move',x:0,z:0};first.players[0].team=6;
  assert.notDeepEqual(first,battle.snapshot());assert.deepEqual(second,battle.snapshot());
  assert(second.units.some(u=>u.hp<240));
});

test('deterministic replay and simultaneous combat', () => {
  const setup=()=>createBattleCore({players:[{id:'a',team:1},{id:'b',team:2}],units:[{id:'a1',owner:'a',type:'scout',x:0,z:0},{id:'b1',owner:'b',type:'scout',x:1,z:0}]});
  const a=setup(),b=setup();for(const x of [a,b]){x.command('a',{type:'attack',units:['a1'],target:'b1'});x.command('b',{type:'attack',units:['b1'],target:'a1'});for(let i=0;i<45;i++)x.advance()}
  assert.deepEqual(a.snapshot(),b.snapshot());assert.deepEqual(a.snapshot().units.map(u=>u.hp),[0,0]);
});

test('unknown unit types and malformed or duplicate setup are rejected',()=>{
  assert.throws(()=>createBattleCore({players:[{id:'a',team:1},{id:'a',team:2}],units:[]}));
  assert.throws(()=>createBattleCore({players:[{id:'a',team:1},{id:'b',team:2}],units:[{id:'x',owner:'a',type:'constructor',x:0,z:0}]}));
});
