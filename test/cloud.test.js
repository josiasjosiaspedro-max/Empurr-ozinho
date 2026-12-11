import {test} from 'node:test';import assert from 'node:assert/strict';
import {base, getDraft, finish, total} from '../public/data/state.js';
import {topics,questions,chapters} from '../public/data/catalog.js';
import {mergeProgress} from '../public/data/cloud.js';
import {optionOrder} from '../public/data/improvements.js';
test('sincronização preserva atividades concluídas em aparelhos diferentes sem duplicar XP',()=>{
 const a=base(),b=base();for(const [s,t] of [[a,topics[0]],[b,topics[1]]]){const d=getDraft(s,t.id);d.answers=d.ids.map(id=>questions[id].correct);finish(s,t.id);s.learned[t.concepts[0].id]=true;}
 const c=mergeProgress(a,b);assert.equal(total(c),200);assert.equal(Object.keys(c.learned).length,2);assert.equal(total(mergeProgress(c,c)),200);
});
test('rascunho recupera respostas de dois dispositivos e mantém a etapa recente',()=>{
 const a=base(),t=topics[0];const d=getDraft(a,t.id);d.answers[0]=0;const b=structuredClone(a);b.drafts[t.id].answers[1]=1;b.drafts[t.id].index=2;
 const c=mergeProgress(a,b);assert.deepEqual(c.drafts[t.id].answers.slice(0,2),[0,1]);assert.equal(c.drafts[t.id].index,2);
});
test('ordem das alternativas é estável em um mesmo desafio e varia entre questões',()=>{
 const ids=topics[0].challenges[0].map(q=>q.id);const positions=ids.map(id=>optionOrder(id,'teste').indexOf(questions[id].correct));assert( new Set(positions).size>2);for(const id of ids){assert.deepEqual([...optionOrder(id,'teste')].sort(),[0,1,2,3]);assert.deepEqual(optionOrder(id,'teste'),optionOrder(id,'teste'));}
});
test('avaliações novas abrangem todos os tópicos de cada capítulo',()=>{for(const ch of chapters)for(const bank of ch.balancedFinals){assert.equal(bank.length,20);assert.equal(new Set(bank.map(q=>q.topicId)).size,ch.topics.length);}});
