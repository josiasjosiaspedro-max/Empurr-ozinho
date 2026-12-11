import {chapters,topics,concepts,byTopic,byChapter,byConcept,questions} from './catalog.js';
export const KEY='empurraozinho:v1';
export const avatars=['🧑‍🚀','🦊','🐼','🐱','🐸','🦉','🐻','🐙'];
export const base=()=>({version:1,geometryEpoch:17,profile:{name:'',avatar:0},prefs:{font:0,reduce:false,simple:false,sound:false},learned:{},guided:{},trained:{},watched:{},history:{},drafts:{},errors:[],study:{},resume:null,lastRun:null});
export const tally=(ids,answers)=>ids.reduce((sum,id,i)=>sum+Number(questions[id]?.correct===answers[i]),0);
export const isAnswer=n=>Number.isInteger(n)&&n>=0&&n<4;
export const makeId=()=>globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);
export const level=xp=>[[2800,'Lenda Matemática'],[2000,'Mestre da Matemática'],[1200,'Especialista'],[600,'Investigador'],[200,'Aprendiz'],[0,'Explorador']].find(([min])=>xp>=min)[1];
export const status=(xp,done=true)=>!done?['○','Ainda não iniciado','neutral']:xp>=80?['✓','Dominei o conteúdo','green']:xp>=60?['↗','Estou evoluindo','yellow']:xp>=40?['◆','Preciso praticar mais','orange']:['✦','Preciso de um empurrãozinho','red'];
export function assessment(key){
 if(Object.hasOwn(byTopic,key))return {type:'topic',banks:[...byTopic[key].challenges,...(byTopic[key].legacyBanks||[])],activeBanks:byTopic[key].challenges,title:byTopic[key].title};
 if(Object.hasOwn(byChapter,key))return {type:'final',banks:[...byChapter[key].balancedFinals,...byChapter[key].finals,...(byChapter[key].legacyBanks||[])],activeBanks:byChapter[key].balancedFinals,title:byChapter[key].title};
 return null;
}
export const best=(s,key)=>Math.max(0,...(s.history[key]||[]).filter(a=>a.validated).map(a=>a.xp));
export const sums=(s,ch)=>({
 topicXp:ch.topics.reduce((n,t)=>n+best(s,t.id),0),
 finalXp:best(s,ch.id), maximum:ch.topics.length*100+200,
 done:ch.topics.filter(t=>s.history[t.id]?.length).length,
 started:ch.topics.filter(t=>t.concepts.some(c=>s.learned[c.id])||s.history[t.id]?.length).length
});
export const total=s=>chapters.reduce((result,ch)=>{const a=sums(s,ch);return result+a.topicXp+a.finalXp;},0);
export function getDraft(s,key){
 if(s.drafts[key])return s.drafts[key];
 const item=assessment(key);
 if(!item)return null;
 const previous=s.history[key]||[], used=new Set(previous.map(r=>r.ids[0]));
 const active=item.activeBanks||item.banks;
 const available=active.find(bank=>!used.has(bank[0].id));
 const bank=available||active[previous.length%active.length];
 return s.drafts[key]={id:makeId(),type:item.type,ids:bank.map(q=>q.id),index:0,answers:[],marked:[],start:Date.now(),timer:false,orderVersion:1,validated:Boolean(available)};
}
export function logError(s,qid,answer,source,attempt=''){
 if(!questions[qid]||!isAnswer(answer)||answer===questions[qid].correct)return;
 if(attempt&&s.errors.some(e=>e.attempt===attempt&&e.qid===qid))return;
 s.errors.push({id:makeId(),qid,answer,source,attempt,at:Date.now(),reviewed:false,solved:false});
}
export function finish(s,key){
 const d=s.drafts[key];
 if(!d||d.answers.filter(isAnswer).length!==d.ids.length)return null;
 s.history[key]??=[];
 const previous=s.history[key].find(item=>item.id===d.id);
 if(previous){delete s.drafts[key];return previous;}
 const hits=tally(d.ids,d.answers);
 const record={...d,date:Date.now(),xp:d.type==='sim'?0:hits*10,hits};
 s.history[key].push(record);
 d.ids.forEach((qid,i)=>logError(s,qid,d.answers[i],d.type,d.id));
 delete s.drafts[key];
 if(s.lastRun===key)s.lastRun=null;
 return record;
}
export function performance(record,field){
 const groups={};
 record?.ids.forEach((id,i)=>{
  const q=questions[id],key=q[field];
  groups[key]??={n:0,hits:0};
  groups[key].n++;
  if(q.correct===record.answers[i])groups[key].hits++;
 });
 return groups;
}
export function reviewEvidence(s){
 const pending=new Map();
 for(const e of s.errors){
  if(e.solved)continue;
  const id=questions[e.qid]?.conceptId;
  if(!Object.hasOwn(byConcept,id))continue;
  const row=pending.get(id)||{concept:byConcept[id],weight:0,count:0,lastError:0,n:0,hits:0,later:0,laterHits:0};
  row.count++;
  row.lastError=Math.max(row.lastError,e.at);
  row.weight+=e.source==='final'?4:e.source==='topic'?3:1;
  pending.set(id,row);
 }
 for(const [key,history] of Object.entries(s.history)){
  if(key==='sim')continue;
  const newest=history.findLast(r=>r.validated);
  newest?.ids.forEach((id,i)=>{
   const q=questions[id], row=pending.get(q.conceptId);
   if(!row)return;
   const hit=Number(q.correct===newest.answers[i]);
   row.n++;
   row.hits+=hit;
   if(newest.date>row.lastError){row.later++;row.laterHits+=hit;}
  });
 }
 return [...pending.values()].map(row=>({...row,recovered:row.later>=3&&row.laterHits/row.later>=.8}))
  .sort((a,b)=>b.weight+4*(b.n-b.hits)/Math.max(1,b.n) - (a.weight+4*(a.n-a.hits)/Math.max(1,a.n)));
}
export const priorities=s=>reviewEvidence(s).filter(row=>!row.recovered);
export function badges(s){
 const records=Object.values(s.history).flat().sort((a,b)=>a.date-b.date);
 let streak=0,longest=0;
 records.forEach(r=>{streak=0;r.ids.forEach((id,i)=>{streak=questions[id].correct===r.answers[i]?streak+1:0;longest=Math.max(streak,longest);});});
 const xp=total(s);
 return [
  ['Primeiros passos',Object.keys(s.learned).length>0,'compass'],['Primeiros 100 XP',xp>=100,'bolt'],['Cinco acertos consecutivos',longest>=5,'star'],
  ['Dez acertos consecutivos',longest>=10,'spark'],['Mestre do perímetro',best(s,'13-5')>=80,'ruler'],['Guardião das áreas',sums(s,chapters[1]).topicXp>=560,'grid'],
  ['Explorador dos volumes',best(s,'15-3')>=80,'box'],['Detetive dos gráficos',best(s,'16-5')>=80&&best(s,'16-6')>=80,'chart'],
  ['Mestre das probabilidades',best(s,'16-3')>=80,'dice'],['Campeão da persistência',Object.values(s.history).some(a=>a.length>=3),'heart'],
  ['Superei minha dificuldade',Object.values(s.history).some(a=>a.length>1&&a.some(b=>b.validated&&b.xp>a[0].xp))||s.errors.some(e=>e.solved),'trend'],
  ['Grande Desafio concluído',chapters.some(c=>s.history[c.id]?.length),'flag'],['Nota 10',chapters.some(c=>s.history[c.id]?.some(a=>a.xp===200)),'trophy'],
  ['Mestre do Empurrãozinho',xp===3400,'medal']
 ];
}
export function clean(data){
 if(!data||data.version!==1||!data.profile||!data.history||!Array.isArray(data.errors))throw Error('Arquivo de progresso incompatível.');
 const s=base(), profile=data.profile;
 s.profile={name:typeof profile.name==='string'?profile.name.trim().slice(0,30):'',avatar:Number.isInteger(profile.avatar)&&profile.avatar>=0&&profile.avatar<avatars.length?profile.avatar:0};
 for(const key of Object.keys(s.prefs))s.prefs[key]=key==='font'?Math.max(0,Math.min(2,Math.floor(Number(data.prefs?.font))||0)):data.prefs?.[key]===true;
 // As tentativas legadas são conferidas nos bancos originais; nunca zerar o perfil ao atualizar.
 const permitted={learned:byConcept,trained:questions,guided:questions,watched:byTopic};
 for(const [key,known] of Object.entries(permitted))
  for(const [id,value] of Object.entries(data[key]||{}))if(Object.hasOwn(known,id)&&value===true)s[key][id]=true;
 const isSim=key=>key==='sim';
 const validKeys=new Set([...Object.keys(byTopic),...Object.keys(byChapter),'sim']);
 const cleanRun=(r,key,completed)=>{
  if(!r||!Array.isArray(r.ids)||!Array.isArray(r.answers)||typeof r.id!=='string')return null;
  const item=assessment(key);
  if(item&&!item.banks.some(bank=>bank.length===r.ids.length&&bank.every((q,i)=>q.id===r.ids[i])))return null;
  if(isSim(key)&&(![10,20,40].includes(r.ids.length)||new Set(r.ids).size!==r.ids.length||r.ids.some(id=>!Object.hasOwn(questions,id)||!/-(?:s|d[1-5])-q\d+$/.test(id))))return null;
  const answers=r.ids.map((_,i)=>isAnswer(r.answers[i])?r.answers[i]:null);
  if(completed&&answers.some(x=>x===null))return null;
  const hits=tally(r.ids,answers);
  return {id:r.id.slice(0,100),ids:r.ids,answers,marked:(Array.isArray(r.marked)?r.marked:[]).filter(v=>Number.isInteger(v)&&v>=0&&v<r.ids.length),
   index:Math.max(0,Math.min(r.ids.length-1,Math.floor(+r.index)||0)),start:+r.start||Date.now(),date:+r.date||Date.now(),
   timer:r.timer===true,orderVersion:r.orderVersion===1?1:0,pending:isAnswer(r.pending)?r.pending:null,validated:false,type:item?.type||'sim',hits,xp:isSim(key)?0:hits*10};
 };
 for(const key of validKeys){
  const records=Array.isArray(data.history[key])?data.history[key]:[];
  const used=new Set(), ids=new Set();
  for(const r of records){
   const row=cleanRun(r,key,true);
   if(!row||ids.has(row.id))continue;
   ids.add(row.id);
   row.validated=key!=='sim'&&!used.has(row.ids[0]);
   used.add(row.ids[0]);
   (s.history[key]??=[]).push(row);
  }
  const d=cleanRun(data.drafts?.[key],key,false);
  if(d&&!ids.has(d.id)){d.validated=key!=='sim'&&!used.has(d.ids[0]);s.drafts[key]=d;}
 }
 for(const e of data.errors){
  if(e&&Object.hasOwn(questions,e.qid)&&isAnswer(e.answer)&&e.answer!==questions[e.qid].correct&&['training','topic','final','sim'].includes(e.source)){
   s.errors.push({id:typeof e.id==='string'?e.id.slice(0,100):makeId(),qid:e.qid,answer:e.answer,source:e.source,attempt:typeof e.attempt==='string'?e.attempt:'',at:+e.at||Date.now(),reviewed:!!e.reviewed,solved:!!e.solved});
  }
 }
 const studyTabs=['learn','examples','practice','video','summary','challenge','performance'];
 const studyRecord=(record,id)=>({
  topicId:byConcept[id].topicId,conceptId:id,tab:studyTabs.includes(record.tab)?record.tab:'learn',
  ex:Math.max(0,Math.min(2,Math.floor(+record.ex)||0)),pr:Math.max(0,Math.min(2,Math.floor(+record.pr)||0)),
  step:Math.max(0,Math.min(3,Math.floor(+record.step)||0)),selected:isAnswer(record.selected)?record.selected:null,
  checked:isAnswer(record.checked)?record.checked:null,hint:record.hint===true,
  guideChoice:isAnswer(record.guideChoice)?record.guideChoice:null,guideHelp:['hint','retry'].includes(record.guideHelp)?record.guideHelp:null
 });
 for(const [id,record] of Object.entries(data.study||{})){
  if(record&&Object.hasOwn(byConcept,id))s.study[id]=studyRecord(record,id);
 }
 const lastConcept=data.resume?.conceptId;
 if(Object.hasOwn(byConcept,lastConcept)&&byConcept[lastConcept].topicId===data.resume.topicId){
  s.resume=studyRecord(data.resume,lastConcept);
  s.study[lastConcept]={...s.resume};
 }
 if(validKeys.has(data.lastRun)&&s.drafts[data.lastRun])s.lastRun=data.lastRun;
 return s;
}
export const load=(storage=globalThis.localStorage)=>{try{const value=storage.getItem(KEY);return value?clean(JSON.parse(value)):base();}catch{return base();}};
export function save(state,storage=globalThis.localStorage){storage.setItem(KEY,JSON.stringify(state));}
export const completion=s=>Math.round(100*concepts.filter(c=>s.learned[c.id]).length/concepts.length);
export const missionCount=s=>topics.filter(t=>s.history[t.id]?.length).length;
