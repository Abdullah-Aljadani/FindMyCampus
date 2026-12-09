import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {statistics,filterItems,spotsOf,floorsOf,placeLabel,locations} from '../src/utils/items.js';
import {matchItems} from '../src/utils/itemMatching.js';
import {validate,normalizeSaudiMobile,validateReturn} from '../src/utils/validation.js';
const data=JSON.parse(readFileSync(new URL('../public/data/items.json',import.meta.url)));
const byId=id=>data.find(i=>i.id===id);
const CS='كلية الحاسبات وتقنية المعلومات';
test('23 reports and accurate totals',()=>{assert.equal(statistics(data).total,23);assert.equal(statistics(data).returned,3)});
test('combined search and filters',()=>assert.equal(filterItems(data,{q:'سماعات',status:'Found',location:'المكتبة المركزية',category:'إلكترونيات'}).length,1));
test('oldest sorting',()=>{const results=filterItems(data,{sort:'oldest'});assert.ok(results[0].createdAt<=results.at(-1).createdAt)});
test('matching ranks found headphones',()=>assert.equal(matchItems(byId('demo-1'),data)[0].id,'demo-7'));
test('validation rejects future date and invalid contact',()=>{const errors=validate({...data[0],date:'2099-01-01',contact:'invalid'});assert.ok(errors.date&&errors.contact)});
test('valid report',()=>assert.deepEqual(validate({...data[0],date:'2020-01-01'}),{}));
test('college floors list rooms, corridors and prayer room',()=>{
  const ground=spotsOf(CS,'الدور الأرضي');
  assert.equal(ground.length,22);
  for(const s of ['الممرات','المصلى','L0-1','L0-20']) assert.ok(ground.includes(s),s);
  assert.ok(spotsOf('كلية الهندسة','الدور الأول').includes('H1-20'));
  assert.ok(spotsOf('كلية العلوم','الدور الثاني').includes('H2-1'));
});
test('central library has floors but no rooms',()=>{
  assert.deepEqual(floorsOf('المكتبة المركزية'),['الدور الأرضي','الدور الأول','الدور الثاني']);
  assert.deepEqual(spotsOf('المكتبة المركزية','الدور الأول'),[]);
  assert.deepEqual(floorsOf('الصالة الرياضية'),[]);
});
test('every demo location, floor and spot is valid',()=>{
  for(const i of data){
    assert.ok(locations.includes(i.location),i.id);
    if(i.floor) assert.ok(floorsOf(i.location).includes(i.floor),i.id);
    if(i.spot) assert.ok(spotsOf(i.location,i.floor).includes(i.spot),i.id);
  }
});
test('search finds a room code',()=>assert.deepEqual(filterItems(data,{q:'L0-7'}).map(i=>i.id),['demo-19']));
test('place label',()=>{
  assert.equal(placeLabel(byId('demo-19')),CS+' · الدور الأرضي · قاعة L0-7');
  assert.equal(placeLabel(byId('demo-22')),CS+' · الدور الأرضي · المصلى');
  assert.equal(placeLabel(byId('demo-5')),'المكتبة المركزية · الدور الثاني');
  assert.equal(placeLabel(byId('demo-6')),'مواقف السيارات');
});
test('saudi mobile numbers are normalized to +9665XXXXXXXX',()=>{
  for(const v of ['0551234567','551234567','+966551234567','00966551234567','+966 55 123 4567','٠٥٥١٢٣٤٥٦٧'])
    assert.equal(normalizeSaudiMobile(v),'+966551234567',v);
  for(const v of ['','0111234567','55123456','5512345678','+971551234567','abc'])
    assert.equal(normalizeSaudiMobile(v),null,v);
});
test('return details require name, valid mobile and past date',()=>{
  assert.deepEqual(validateReturn({name:'محمد',phone:'0551234567',date:'2026-01-01'}),{});
  const errors=validateReturn({name:' ',phone:'123',date:'2099-01-01'});
  assert.ok(errors.name&&errors.phone&&errors.date);
});
