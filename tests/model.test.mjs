import { test } from 'node:test';
import assert from 'node:assert/strict';
import { demoLedger, emptyLedger, parseAmount, record } from '../src/model.ts';
const item=(kind,cents)=>({id:1,at:0,kind,name:kind,cents});
test('parses exact cents and rejects invalid numbers',()=>{
  for(const [input,expected] of [['0',0],['10.',1000],['1.09',109],['1.1',110],['.1',0],['-2',0],['1.001',0],['1e3',0]]) assert.equal(parseAmount(input),expected);
});
test('cash, savings, requests and scheduled orders share one ledger',()=>{
  const funded=record(emptyLedger,item('Add Cash',1000));
  const saved=record(funded,item('Save',250));
  const requested=record(saved,item('Request',1100));
  const scheduled=record(requested,item('Schedule',1000));
  assert.equal(scheduled.balance,750);
  assert.equal(scheduled.savings,250);
  assert.equal(scheduled.entries.length,4);
  assert.equal(record(scheduled,item('Pay',751)),scheduled);
  assert.equal(record(scheduled,item('Cash Out',750)).balance,0);
});

test('demo activity is newest first and does not fund or change the starting wallet',()=>{
  const ledger=demoLedger(1000000000);
  assert.equal(ledger.balance,0);
  assert.equal(ledger.savings,0);
  assert.ok(ledger.entries.length>0);
  assert.ok(ledger.entries.every((e,i,items)=>!i||items[i-1].at>e.at));
  assert.equal(new Set(ledger.entries.map(e=>e.id)).size,ledger.entries.length);
  assert.equal(emptyLedger.entries.length,0);
});
