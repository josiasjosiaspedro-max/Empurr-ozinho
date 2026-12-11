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
 assert.equal(all.filter(q=>!q.id.includes("-v17-")).length,3622);
 assert.equal(all.filter(q=>q.id.includes("-v17-")).length,274);
 const normalized=q=>q.prompt.normalize('NFC').replace(/\s+/g,' ').trim().toLocaleLowerCase('pt-BR');
 assert.equal(new Set(all.map(normalized)).size,all.length);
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
// Verificações independentes das fórmulas e rótulos do gerador.
function areaByTriangles(points){
 const [x,y]=points[0];
 return Math.abs(points.slice(1,-1).reduce((sum,[a,b],i)=>{
  const [c,d]=points[i+2];
  return sum+(a-x)*(d-y)-(c-x)*(b-y);
 },0))/2;
}
const areaOf=v=>v.radius?3*v.radius**2:areaByTriangles(v.outline)-(v.holes||[]).reduce((n,p)=>n+areaByTriangles(p),0);
function volumeOf({type,x,y,h}){
 if(type==='cube')return x**3;
 if(type==='box')return x*y*h;
 if(type==='prism')return x*y*h/2;
 if(type==='cylinder')return 3*x**2*h;
 if(type==='cone')return x**2*h;
 if(type==='pyramid')return x*y*h/3;
 throw Error('Sólido não reconhecido: '+type);
}
test('validar as igualdades aritméticas completas usadas nas resoluções',()=>{
 // O analisador lê a explicação exibida, independentemente do cálculo do gerador.
 const number=/-?\d+(?:,\d+)?/;
 const arithmetic=/((?:\(\s*)*-?\d+(?:,\d+)?(?:\s*\)*\s*[×+÷−]\s*(?:\(\s*)*-?\d+(?:,\d+)?)+\s*\)*)\s*=\s*(-?\d+(?:,\d+)?)(?![\d,]|\d*\/)/g;
 let checked=0;
 function compute(expr){
  const tokens=expr.match(/-?\d+(?:,\d+)?|[()×+÷−]/g);
  let i=0;
  function factor(){
   const t=tokens[i++];
   if(t==='('){
    const n=sum();
    assert.equal(tokens[i++],')',expr);
    return n;
   }
   assert(number.test(t||''),expr);
   return Number(t.replace(',','.'));
  }
  function product(){
   let n=factor();
   while(tokens[i]==='×'||tokens[i]==='÷'){
    const op=tokens[i++], x=factor();
    n=op==='×'?n*x:n/x;
   }
   return n;
  }
  function sum(){
   let n=product();
   while(tokens[i]==='+'||tokens[i]==='−'){
    const op=tokens[i++], x=product();
    n=op==='+'?n+x:n-x;
   }
   return n;
  }
  const value=sum();
  assert.equal(i,tokens.length,expr);
  return value;
 }
 for(const q of Object.values(questions)){
  for(const m of q.reason.matchAll(arithmetic)){
   assert.equal(fmt(compute(m[1])),m[2],q.id+' '+q.reason);checked++;
  }
  const v=q.visual, a=parseFloat(q.answer.replace(',','.'));
  if(!v||!Number.isFinite(a))continue;
  if(v.kind==='geometry-v17'){
   assert.equal(fmt(areaOf(v))+' '+v.unit+'²',q.answer,q.id);
   if(v.parts.length)assert.equal(v.parts.reduce((n,p)=>n+areaByTriangles(p),0),areaOf(v),q.id+' decomposição');
   continue;
  }
  if(v.kind==='volume-v17'){
   const vols=v.parts.map(volumeOf);
   assert.equal(fmt(vols[0]+(v.subtract?-1:1)*(vols[1]||0))+' cm³',q.answer,q.id);
   continue;
  }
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
