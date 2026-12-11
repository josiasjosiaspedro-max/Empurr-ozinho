import test from 'node:test';
import assert from 'node:assert/strict';
import {fitDimensions,visual,boxNet} from '../public/visuals.js';
import {concepts,questions} from '../public/data/catalog.js';
import {teachingVisualFor} from '../public/data/teaching.js';
const dims=html=>[...html.matchAll(/<rect\b[^>]*width="([\d.]+)" height="([\d.]+)"/g)].map(m=>[+m[1],+m[2]]);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' != '+b);
test('Quadrados e retângulos conservam proporções',()=>{
 for(const [x,y] of [[19,19],[18,5],[5,18],[2,100]]){
  const [w,h]=dims(visual({kind:'rect',x,y}))[0];close(w/h,x/y);
 }
 assert.equal(fitDimensions(19,19).w,fitDimensions(19,19).h);
});
test('Malhas têm células quadradas e todas as linhas, sem truncamento',()=>{
 const html=visual({kind:'grid',x:19,y:19,z:3});
 const d=dims(html);close(d[0][0],d[0][1]);for(const [w,h] of d.slice(1,-1))close(w,h);
 assert.equal((html.match(/stroke="#ad91ee"/g)||[]).length,36);
});
test('Figuras compostas usam escala comum',()=>{
 for(const subtract of [true,false]){
 const [main,small]=dims(visual({kind:'compound',x:18,y:8,w:5,h:3,subtract}));
 close(main[0]/main[1],18/8);close(small[0]/small[1],5/3);close(main[0]/18,small[0]/5);}
});
test('Planificação contém três pares corretos de faces',()=>{
 const d=dims(boxNet(4,3,2));assert.equal(d.length,6);
 close(d[0][0]/d[0][1],2);close(d[1][0]/d[1][1],1.5);close(d[4][0]/d[4][1],4/3);
 assert.deepEqual(d[0],d[2]);assert.deepEqual(d[1],d[3]);assert.deepEqual(d[4],d[5]);
});
test('Triângulo com base e altura usa escala comum',()=>{
 const html=visual({kind:'triangle',x:18,y:5});
 const m=html.match(/M([\d.]+) ([\d.]+)H([\d.]+)L([\d.]+) ([\d.]+)Z/);
 assert.ok(m);close((+m[3]-+m[1])/(+m[2]-+m[5]),18/5);
});
test('Todos os visuais do catálogo são renderizáveis',()=>{
 for(const q of Object.values(questions))if(q.visual)assert.ok(visual(q.visual).length,q.id);
 for(const c of concepts){const v=teachingVisualFor(c);if(v)assert.ok(visual(v).length,c.id);}
});
test('Exemplos autorais de perímetro usam as medidas do próprio texto',()=>{
 const square=teachingVisualFor({id:'13-5-1'}),rect=teachingVisualFor({id:'13-5-2'});
 assert.deepEqual([square.x,square.y],[5,5]);assert.deepEqual([rect.x,rect.y],[18,5]);
});
