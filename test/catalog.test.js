import test from 'node:test';
import assert from 'node:assert/strict';
import {chapters,topics,concepts,questions,byConcept,byTopic} from '../public/data/catalog.js';
import {fmt} from '../public/data/engine.js';
import {existsSync} from 'node:fs';

test('quatro capítulos, 26 missões, 107 conceitos e banco-base de 340 questões',()=>{
 assert.deepEqual(chapters.map(c=>c.topics.length),[6,7,7,6]);
 assert.equal(concepts.length,107);
 assert.equal(topics.reduce((n,t)=>n+t.challenges[0].length,0),260);
 assert.equal(chapters.reduce((n,c)=>n+c.finals[0].length,0),80);
 for(const c of concepts){
  assert.equal(c.examples.length,3);
  assert.equal(c.training.length,3);
  assert(c.explain.length>40);
  assert(c.summary.length>=11);
 }
 for(const t of topics)for(const bank of t.challenges){
  assert.equal(bank.length,10);
  assert.deepEqual(new Set(bank.map(q=>q.conceptId)),new Set(t.concepts.map(c=>c.id)));
  assert.deepEqual(bank.map(q=>q.difficulty),['Fácil','Fácil','Fácil','Fácil','Intermediário','Intermediário','Intermediário','Intermediário','Difícil','Difícil']);
  const counts=bank.reduce((a,q)=>(a[q.correct]++,a),[0,0,0,0]);
  assert(counts.every(x=>x===2||x===3));
 }
 for(const c of chapters)for(const bank of c.finals){
  assert.equal(bank.length,20);
  assert.deepEqual(new Set(bank.map(q=>q.topicId)),new Set(c.topics.map(t=>t.id)));
  assert.deepEqual(bank.map(q=>q.difficulty),Array(8).fill('Fácil').concat(Array(8).fill('Intermediário'),Array(4).fill('Difícil')));
  assert.deepEqual(bank.reduce((a,q)=>(a[q.correct]++,a),[0,0,0,0]),[5,5,5,5]);
 }
});
test('questões com identificadores únicos, enunciados distintos e quatro opções',()=>{
 const all=Object.values(questions);
 assert.equal(all.length,3622);
 assert.equal(new Set(all.map(q=>q.prompt)).size,all.length);
 for(const q of all){
  assert.equal(q.options.length,4,q.id);
  assert.equal(new Set(q.options).size,4,q.id);
  assert(q.correct>=0&&q.correct<4,q.id);
  assert.equal(q.options[q.correct],q.answer,q.id);
  assert.equal(byConcept[q.conceptId].topicId,q.topicId,q.id);
  assert(byTopic[q.topicId]&&q.hint&&q.reason,q.id);
  assert.equal(q.mistakes.filter(Boolean).length,3,q.id);
 }
});
test('validar as igualdades aritméticas completas usadas nas resoluções',()=>{
 // O analisador lê a explicação exibida, independentemente do cálculo do gerador.
 const arithmetic=/(-?\d+(?:,\d+)?(?:\s*[×+÷−]\s*-?\d+(?:,\d+)?)+)\s*=\s*(-?\d+(?:,\d+)?)(?![\d,]|\d*\/)/g;
 let checked=0;
 function compute(expr){
  const terms=expr.match(/\d+(?:,\d+)?|[×+÷−]/g);
  const numbers=terms.map(v=>/^\d/.test(v)?+v.replace(',','.'):v);
  let running=numbers[0], sum=0, sign=1;
  for(let i=1;i<numbers.length;i+=2){
   const op=numbers[i], n=numbers[i+1];
   if(op==='×')running*=n;
   else if(op==='÷')running/=n;
   else {sum+=sign*running;sign=op==='+'?1:-1;running=n;}
  }
  return sum+sign*running;
 }
 for(const q of Object.values(questions)){
  for(const m of q.reason.matchAll(arithmetic)){
   if(q.reason.slice(0,m.index).trim().endsWith('× (')||q.reason.slice(0,m.index).trim().endsWith('('))continue;
   assert.equal(fmt(compute(m[1])),m[2],q.id+' '+q.reason);checked++;
  }
  const v=q.visual, a=parseFloat(q.answer.replace(',','.'));
  if(!v||!Number.isFinite(a))continue;
  if(q.topicId==='14-4')assert(a%(v.x*v.y/2)===0,q.id);
  if(q.topicId==='14-5')assert.equal(a,v.x*v.y+(v.subtract?-1:1)*v.w*v.h,q.id);
  if(q.topicId==='15-3')assert(a===v.x*v.y*v.z||a===2*v.x*v.y*v.z||a===v.x*v.y*(v.z-1),q.id);
  if(q.topicId==='13-5'&&q.conceptId==='13-5-1')assert.equal(a,4*v.x,q.id);
 }
 assert(checked>1000);
});
test('cada missão tem vídeo, miniatura e legenda locais',()=>{
 for(const t of topics)for(const ext of ['mp4','webp','vtt'])
  assert(existsSync(new URL(`../public/videos/${t.id}.${ext}`,import.meta.url)),t.id+'.'+ext);
});

test('simulados têm quarenta questões por missão e usam um banco separado',()=>{
 const formal=new Set([...topics.flatMap(t=>t.challenges.flat()),...chapters.flatMap(c=>c.finals.flat())].map(q=>q.id));
 for(const t of topics){
  assert.equal(t.simulation.length,40);
  assert.deepEqual(new Set(t.simulation.map(q=>q.conceptId)),new Set(t.concepts.map(c=>c.id)));
  assert(t.simulation.every(q=>!formal.has(q.id)&&q.topicId===t.id));
 }
});
