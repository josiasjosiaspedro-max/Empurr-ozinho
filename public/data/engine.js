const numberFormat=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:6,useGrouping:false});
export const fmt=n=>typeof n==='number'?numberFormat.format(n):n;
const levels=['Fácil','Intermediário','Difícil'];
export const raw=[];
let chapter, topic;
export function region(id,title,name,desc,icon,color){
  chapter={id,title,name,desc,icon,color,topics:[]};
  raw.push(chapter);
}
export function mission(title,icon,visual){
  topic={id:`${chapter.id}-${chapter.topics.length+1}`,chapterId:chapter.id,title,icon,visual,concepts:[]};
  chapter.topics.push(topic);
}
export function concept(title,explain,summary,rule){
  topic.concepts.push({id:`${topic.id}-${topic.concepts.length+1}`,topicId:topic.id,title,explain,summary,rule});
}
export const random = (seed, min, count) => {
  const mixed=Math.imul(seed ^ 903041, 0x45d9f3b);
  const result=Math.imul(mixed ^ (mixed>>>16),0x45d9f3b);
  return min+((result ^ (result>>>16))>>>0)%count;
};
const objects=['cartaz','painel','tabuleiro','mural','tapete','jardim','laboratório','pátio','estandarte','quadro','piso','galpão','palco','canteiro','mostruário','envelope','folheto','armário','balcão','adesivo'];
const people=['Ana','Bia','Caio','Davi','Eva','Fábio','Gabi','Heitor','Iara','João','Lia','Luan','Mara','Nina','Otávio','Ravi','Sara','Téo','Yara','Zeca'];
export const model = fn => (seed,d) => {
  const a=random(seed,3,12), b=random(seed+101,2,8), c=random(seed+271,2,7);
  return fn(a,b,c,d,objects[random(seed+907,0,objects.length)],people[random(seed+617,0,people.length)]);
};
export function solved(prompt, answer, calculation, hint, unit='', distractors=[], visual=null, mistakes=[]){
  return {prompt,answer,calculation,hint,unit,distractors,visual,mistakes};
}
export const choice = (cases, question, explain) => (seed,d) => {
  const i=random(seed,0,cases.length), [item,answer,...options]=cases[i];
  const person=people[random(seed+93,0,people.length)];
  const intro=[
    'Em uma ficha de estudo aparece', 'No caderno de '+person+' está escrito',
    'Para montar um jogo, '+person+' analisa', 'Na investigação da turma, '+person+' tirou o cartão',
    person+' escolheu revisar o cartão','Uma equipe precisa justificar o cartão','Em sua revisão, '+person+' sorteou o cartão'
  ];
  const stem=question(item);
  if(d===2){
    const candidate=cases.slice(i+1).concat(cases.slice(0,i)).find(row=>row[1]!==answer);
    if(candidate){
      const [other,otherAnswer,...otherOptions]=candidate;
      const firstWrong=options.find(v=>v!==answer), secondWrong=otherOptions.find(v=>v!==otherAnswer);
      const combined=answer+' / '+otherAnswer;
      return solved(intro[random(seed+183,0,intro.length)]+' «'+item+'» (cartão A) e «'+other+'» (cartão B). '+stem+' Responda na ordem A e B.',
        combined,'Cartão A: '+explain(item,answer)+' Cartão B: '+explain(other,otherAnswer),
        'Confira cada cartão separadamente. Na alternativa, a primeira parte corresponde ao cartão A e a segunda ao cartão B.',
        '',[firstWrong+' / '+otherAnswer,answer+' / '+secondWrong,firstWrong+' / '+secondWrong],null,
        ['Confira a classificação do cartão A.','Confira a classificação do cartão B.','Compare as duas partes com os respectivos cartões.']);
    }
  }
  return solved(intro[random(seed+183,0,intro.length)]+' «'+item+'». '+stem,answer,explain(item,answer),
    'Volte à definição e compare cada alternativa com as informações do cartão.','',options);
};
function optionText(value, unit){
  return `${fmt(value)}${unit ? ' '+unit : ''}`;
}
function buildQuestion(c, seed, difficulty, id, position){
  const detail=c.rule(seed,difficulty);
  let fallback=[];
  if(typeof detail.answer==='number') {
    const n=detail.answer;
    fallback=[n+1,n-1,n*2,n/2,n+2,n+3].filter(v=>v>=0).map(v=>Number(v.toFixed(6)));
  }
  const answer=optionText(detail.answer,detail.unit);
  const options=[...new Set([...detail.distractors,...fallback].map(v=>optionText(v,detail.unit)))].filter(v=>v!==answer).slice(0,3);
  if(options.length!==3) throw Error(`Alternativas insuficientes: ${c.title} / ${detail.prompt}`);
  const mistakes=options.map((option,i)=>detail.mistakes[i] || (typeof detail.answer==='number'
    ? `Confira a etapa do cálculo que leva ao valor ${answer}. O valor ${option} não resulta dessa operação com os dados do enunciado.`
    : `A opção “${option}” não corresponde à informação pedida. Compare-a com a situação descrita no enunciado e com a resolução.`));
  options.splice(position,0,answer);
  mistakes.splice(position,0,'');
  return {id,topicId:c.topicId,conceptId:c.id,difficulty:levels[difficulty],prompt:detail.prompt,options,correct:position,
    hint:detail.hint,reason:detail.calculation,answer,visual:detail.visual,mistakes,
    steps:[`Identifique o que a pergunta pede. ${detail.hint}`,detail.calculation,`Resposta: ${answer}.`]};
}
const seen=new Set();
function unique(c, seed, d, id, pos){
  for(let i=0;i<2400;i++){
    const q=buildQuestion(c,seed+i*681,d,id,pos);
    if(!seen.has(q.prompt)){
      seen.add(q.prompt);
      return q;
    }
  }
  throw Error(`Banco esgotado para ${c.title}`);
}
export function prepare(){
  seen.clear();
  for(const ch of raw){
    for(const [ti,t] of ch.topics.entries()){
      for(const [ci,c] of t.concepts.entries()){
        const start=Number(ch.id)*100000+ti*10000+ci*1700;
        c.examples=Array.from({length:3},(_,i)=>unique(c,start+i*117,i,`${c.id}-e${i+1}`,(ci+i)%4));
        c.training=Array.from({length:3},(_,i)=>unique(c,start+400+i*117,i,`${c.id}-p${i+1}`,(ci+i+1)%4));
      }
    }
  }
  for(const ch of raw){
    for(const [ti,t] of ch.topics.entries()){
      t.challenges=Array.from({length:5},(_,version)=>Array.from({length:10},(_,i)=>{
        const c=t.concepts[(i+version)%t.concepts.length];
        return unique(c, Number(ch.id)*72521+ti*6201+version*223+i*31,i<4?0:i<8?1:2,`${t.id}-d${version+1}-q${i+1}`,(i+ti+version)%4);
      }));
    }
    ch.finals=Array.from({length:4},(_,version)=>Array.from({length:20},(_,i)=>{
      const t=ch.topics[(i+version)%ch.topics.length], c=t.concepts[(Math.floor(i/ch.topics.length)+i+version)%t.concepts.length];
      return unique(c,Number(ch.id)*51901+version*2221+i*83,i<8?0:i<16?1:2,`${ch.id}-g${version+1}-q${i+1}`,(i+version)%4);
    }));
  }
  // Append practice-only items after the existing banks to preserve their exported question IDs and answers.
  for(const ch of raw){
    for(const [ti,t] of ch.topics.entries()){
      t.simulation=Array.from({length:40},(_,i)=>{
        const c=t.concepts[i%t.concepts.length], category=Math.floor(i/t.concepts.length);
        const d=category%5<2?0:category%5<4?1:2;
        return unique(c,Number(ch.id)*108347+ti*9109+i*503,d,`${t.id}-s-q${i+1}`,(i+ti)%4);
      });
    }
  }
  // New finals follow the legacy banks so historical question IDs and answers are unchanged.
  for(const ch of raw){
    ch.balancedFinals=Array.from({length:4},(_,v)=>{
      const usedByTopic=new Map(), usedConcepts=new Set();
      return Array.from({length:20},(_,i)=>{
        const t=ch.topics[(i+v)%ch.topics.length];
        const turn=usedByTopic.get(t.id)||0; usedByTopic.set(t.id,turn+1);
        const offset=v*3+turn;
        const c=t.concepts.map((_,j)=>t.concepts[(offset+j)%t.concepts.length]).find(x=>!usedConcepts.has(x.id))||t.concepts[offset%t.concepts.length];
        usedConcepts.add(c.id);
        return unique(c,Number(ch.id)*194327+v*9001+i*719,i<8?0:i<16?1:2,`${ch.id}-b${v+1}-q${i+1}`,random(i+v*31+Number(ch.id)*101,0,4));
      });
    });
  }
  return raw;
}
