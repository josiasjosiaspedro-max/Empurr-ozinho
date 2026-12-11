import test from 'node:test';
import assert from 'node:assert/strict';
import {chapters,topics,questions} from '../public/data/catalog.js';
import {base,best,finish,getDraft,load,save,total,KEY,status,level,clean,priorities,reviewEvidence,logError} from '../public/data/state.js';
function answer(state,key,hits){
 const d=getDraft(state,key);
 d.answers=d.ids.map((id,i)=>(questions[id].correct+(i<hits?0:1))%4);
 return finish(state,key);
}
test('limites por capítulo e XP geral, níveis e faixas',()=>{
 const s=base();
 for(const t of topics)answer(s,t.id,10);
 assert.equal(total(s),2600);
 for(const c of chapters)assert.equal(answer(s,c.id,20).xp,200);
 assert.equal(total(s),3400);
 assert.deepEqual([0,199,200,600,1200,2000,2800].map(level),['Explorador','Explorador','Aprendiz','Investigador','Especialista','Mestre da Matemática','Lenda Matemática']);
 assert.deepEqual([0,40,60,80,100].map(x=>status(x)[2]),['red','orange','yellow','green','green']);
});
test('recuperação preserva a primeira e a última tentativa, e só o melhor XP entra no mapa',()=>{
 const s=base(), id=topics[0].id;
 for(const hits of [4,7,9,5,8])answer(s,id,hits);
 assert.equal(best(s,id),90);
 assert.equal(total(s),90);
 const review=answer(s,id,10);
 assert.equal(review.validated,false);
 assert.equal(best(s,id),90);
 assert.equal(finish(s,id),null);
 assert.deepEqual(s.history[id].map(r=>r.xp),[40,70,90,50,80,100]);
});
test('salvamento e restauração preservam rascunho, histórico, marcações e respostas',()=>{
 const s=base(), id=chapters[0].id;
 answer(s,id,18);
 const d=getDraft(s,id);
 d.answers[2]=1;d.marked=[2];d.index=2;d.timer=true;
 const storage=new Map(), adapter={setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)};
 save(s,adapter);
 const copy=load(adapter);
 assert.equal(copy.drafts[id].index,2);
 assert.equal(copy.drafts[id].answers[2],1);
 assert.deepEqual(copy.drafts[id].marked,[2]);
 assert.equal(copy.drafts[id].timer,true);
 assert.equal(copy.history[id][0].xp,180);
 assert.equal(copy.errors.length,2);
 storage.set(KEY,'{');
 assert.equal(load(adapter).version,1);
 assert.equal(total(load(adapter)),0);
});
test('a importação recalcula XP, descarta duplicatas e ignora tentativas inválidas',()=>{
 const s=base(), key=topics[2].id, r=answer(s,key,6);
 s.history[key].push({...r},{...r,id:'outro',xp:100});
 r.xp=100000;
 const copy=clean(s);
 assert.equal(copy.history[key].length,2);
 assert.equal(copy.history[key][1].validated,false);
 assert.equal(best(copy,key),60);
 assert.throws(()=>clean({version:3}));
});
test('treinos registram erros e indicam revisão sem mudar a pontuação',()=>{
 const s=base(),q=topics[0].concepts[0].training[0];
 logError(s,q.id,(q.correct+1)%4,'training');
 s.trained[q.id]=true;
 assert.equal(total(s),0);
 assert.equal(priorities(s)[0].concept.id,q.conceptId);
 s.errors[0].solved=true;
 assert.deepEqual(priorities(s),[]);
});
test('simulados são corrigidos sem criar XP e com seus erros separados',()=>{
 const s=base();
 const ids=topics[0].challenges[0].map(q=>q.id);
 s.drafts.sim={id:'sim-teste',type:'sim',ids,index:0,answers:ids.map(id=>questions[id].correct),marked:[],start:Date.now(),timer:false,validated:false};
 assert.equal(finish(s,'sim').xp,0);
 assert.equal(s.history.sim[0].hits,10);
 assert.equal(total(s),0);
});

test('retoma a etapa e a alternativa de cada conceito após exportar e importar',()=>{
 const s=base(), [first,second]=topics[0].concepts;
 const guide={topicId:first.topicId,conceptId:first.id,tab:'examples',ex:1,step:1,guideChoice:2,guideHelp:'hint'};
 const training={topicId:second.topicId,conceptId:second.id,tab:'practice',pr:2,selected:1,checked:1,hint:true};
 s.study[first.id]=guide;
 s.study[second.id]=training;
 s.resume=training;
 const copy=clean(JSON.parse(JSON.stringify(s)));
 assert.equal(copy.study[first.id].guideChoice,2);
 assert.equal(copy.study[first.id].guideHelp,'hint');
 assert.equal(copy.study[first.id].step,1);
 assert.equal(copy.resume.checked,1);
 assert.equal(copy.resume.pr,2);
 // A versão anterior tinha apenas o local de retomada global.
 delete s.study;
 assert.equal(clean(s).study[second.id].selected,1);
});
test('rascunhos de simulados de versões antigas e novas sobrevivem à importação',()=>{
 const s=base(), t=topics[0];
 for(const bank of [t.challenges[0],t.simulation.slice(0,10)]){
  s.drafts.sim={id:'sim-em-andamento',type:'sim',ids:bank.map(q=>q.id),index:1,answers:[0],marked:[1],start:Date.now()};
  assert.equal(clean(s).drafts.sim.ids[0],bank[0].id);
  assert.equal(clean(s).drafts.sim.answers[0],0);
 }
});
test('recuperação por questões inéditas requer evidência e conserva o erro anterior',()=>{
 const s=base(), t=topics[0], c=t.concepts[0];
 const training=c.training[0];
 logError(s,training.id,(training.correct+1)%4,'training');
 const r=answer(s,t.id,10);
 s.errors[0].at=100;
 r.date=200;
 const evidence=reviewEvidence(s)[0];
 assert(evidence.later>=3);
 assert.equal(evidence.recovered,true);
 assert.equal(s.errors[0].solved,false);
 assert.deepEqual(priorities(s),[]);
 r.validated=false;
 assert.equal(priorities(s)[0].concept.id,c.id);
});

test('atualização V17 mantém histórico, XP e rascunhos de área e volume do banco anterior',()=>{
 const s=base();
 delete s.geometryEpoch;
 s.profile.name='Teste de migração';
 const select=(key,bank)=>{
  const d=getDraft(s,key);
  d.ids=bank.map(q=>q.id);
  return d;
 };
 for(const [key,topic,chapter] of [['14-5',topics.find(t=>t.id==='14-5'),chapters.find(c=>c.id==='14')],['15-3',topics.find(t=>t.id==='15-3'),chapters.find(c=>c.id==='15')]]){
  const legacy=topic.legacyBanks[0];
  const completed=select(key,legacy);
  completed.answers=legacy.map(q=>q.correct);
  finish(s,key);
  const bank=chapter.legacyBanks[0];
  select(chapter.id,bank).answers=[bank[0].correct];
  s.learned[topic.concepts[0].id]=true;
 }
 const updated=clean(JSON.parse(JSON.stringify(s)));
 assert.equal(updated.profile.name,s.profile.name);
 assert.deepEqual(updated.learned,s.learned);
 assert.equal(total(updated),200);
 for(const key of ['14-5','15-3']){
  assert.deepEqual(updated.history[key][0].ids,s.history[key][0].ids);
  assert.equal(updated.history[key][0].hits,10);
 }
 for(const key of ['14','15']){
  assert.deepEqual(updated.drafts[key].ids,s.drafts[key].ids);
  assert.equal(updated.drafts[key].answers[0],s.drafts[key].answers[0]);
 }
});
