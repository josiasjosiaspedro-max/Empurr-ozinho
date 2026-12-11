import test from 'node:test';
import assert from 'node:assert/strict';
import {questions,byConcept,topics} from '../public/data/catalog.js';
import {presentQuestion,studyStrategy,mistakeAdvice} from '../public/data/pedagogy.js';
import {adaptiveLevel,adaptiveQuestion} from '../public/data/improvements.js';
test('Revisão pedagógica preserva IDs, opções e índices canônicos',()=>{
 for(const q of Object.values(questions)){const r=presentQuestion(q,byConcept[q.conceptId]);assert.equal(r.id,q.id);assert.equal(r.prompt,q.prompt);assert.deepEqual(r.options,q.options);assert.equal(r.correct,q.correct);assert.equal(r.answer,q.answer);assert.equal(r.steps.length,3);assert.equal(r.mistakes[q.correct],'');for(let i=0;i<4;i++)if(i!==q.correct)assert.ok(r.mistakes[i].length>20);}
});
test('Questões de leitura não repetem os dados no enunciado',()=>{
 const lines=Object.values(questions).filter(q=>q.visual?.kind==='line'&&q.conceptId.startsWith('16-6'));
 assert.ok(lines.length>0);for(const q of lines){assert.ok(q.displayPrompt.includes('Observe os pontos'));assert.ok(!/segunda \d+, terça/.test(q.displayPrompt));}
 const tables=Object.values(questions).filter(q=>q.visual?.kind==='table'&&q.conceptId.startsWith('16-4'));
 assert.ok(tables.length>0);for(const q of tables)assert.ok(!/maçã \d+, banana \d+/.test(q.displayPrompt));
});
test('Pistas específicas para confundir perímetro e área',()=>{
 const q={options:['24 cm','10 cm','20 cm','4 cm'],correct:2,answer:'20 cm',visual:{kind:'rect',x:6,y:4}};
 const c={topicId:'13-5'};
 assert.match(mistakeAdvice(q,0,c),/área/);assert.match(mistakeAdvice(q,1,c),/dois lados/);
});
test('Treino sobe após dois acertos e recua após erro',()=>{
 assert.equal(adaptiveLevel(0,true,1),0);assert.equal(adaptiveLevel(0,true,2),1);assert.equal(adaptiveLevel(2,false,0),1);
 for(const t of topics)for(const c of t.concepts){const used=[];for(let i=0;i<3;i++){const q=adaptiveQuestion(t,c,i,used);assert.ok(q,c.id);assert.ok(!used.includes(q.id));used.push(q.id);}assert.ok(studyStrategy(c).length>20);}
});
