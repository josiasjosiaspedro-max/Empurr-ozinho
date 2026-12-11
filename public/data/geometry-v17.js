import {registrarQuestoes} from './bank-v17.js';

// Revisão v17: questões de área com geometria verificável e IDs novos.
const fmt=n=>new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2,useGrouping:false}).format(n);
const round=n=>Math.round(n*100)/100;
const levels=['Fácil','Intermediário','Difícil'];
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
export const polygonArea=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0];},0))/2;
const L=(x,y,n,anchor='bottom')=>({x,y,n,anchor});
const geometry=(outline,parts,labels,unit,extra={})=>({kind:'geometry-v17',outline,parts,labels,unit,...extra});
const hash=s=>{let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;};
const makeSimple=(type,a,b,variant)=>{
 const x=a+4,y=b+2,unit=variant%2?'m':'cm',u=unit+'²';
 const context=unit==='m'?['Um jardim','Uma sala','Um canteiro','Uma praça']:['Um adesivo','Uma folha de papel','Uma peça de papel colorido','Uma etiqueta'];
 let v,answer,prompt,formula,hint,wrong;
 if(type===0){
  answer=x*x;const p=rect(0,0,x,x);v=geometry(p,[p],[L(x/2,x,x)],unit);
  prompt=variant%3===0?'Qual é a área do quadrado da figura? O lado mede '+x+' '+unit+'.':context[0]+' tem formato quadrado, com lado de '+x+' '+unit+'. Qual é a sua área?';
  formula=x+' × '+x;hint='Multiplique o lado por ele mesmo.';wrong=[4*x,2*x,answer+x];
 }else if(type===1){
  answer=x*y;const p=rect(0,0,x,y);v=geometry(p,[p],[L(x/2,y,x),L(0,y/2,y,'left')],unit);
  prompt=variant%3===1?context[1]+' retangular mede '+x+' '+unit+' de comprimento e '+y+' '+unit+' de largura. Qual é sua área?':'Observe o retângulo. Qual é a área de uma superfície de '+x+' '+unit+' por '+y+' '+unit+'?';
  formula=x+' × '+y;hint='Multiplique comprimento pela largura.';wrong=[2*(x+y),x+y,answer+y];
 }else if(type===2){
  const s=2,p=[[s,0],[x+s,0],[x,y],[0,y]];answer=x*y;
  v=geometry(p,[p],[L(x/2,y,x),L(s,y/2,y,'height')],unit,{height:[s,0,s,y]});
  prompt=variant%3===2?context[2]+' tem forma de paralelogramo, com base de '+x+' '+unit+' e altura de '+y+' '+unit+'. Que área ocupa?':'Calcule a área do paralelogramo de base '+x+' '+unit+' e altura perpendicular '+y+' '+unit+'.';
  formula=x+' × '+y;hint='Use a base e a altura perpendicular, não o lado inclinado.';wrong=[answer/2,x+y,2*answer];
 }else{
  const r=2+a;answer=round(3*r*r);
  v=geometry([],[],[],unit,{radius:r});
  const circleContexts=unit==='m'?['Uma praça','Uma fonte','Uma piscina','Uma pista','Uma arena circular']:['Uma etiqueta','Uma moeda decorativa','Uma tampa','Uma ficha','Uma peça de papel'];
  prompt=circleContexts[(variant+2*b)%circleContexts.length].replace(/ circular$/,'')+' tem formato circular e raio de '+r+' '+unit+'. Qual é a área? Use π = 3.';
  formula='3 × '+r+' × '+r;hint='Multiplique π pelo raio e novamente pelo raio.';wrong=[round(3*r),round(2*3*r),round(4*answer)];
 }
 return {visual:v,answer,prompt,unit:u,hint,wrong,steps:[hint,formula+' = '+fmt(answer)+' '+u,'A área é '+fmt(answer)+' '+u+'.'],family:'simples-'+type};
};
function makeCompound(type,a,b,c,variant,d){
 const W=13+a,H=5+b,w=3+c,h=3+(a+b)%5,s=1+c%2,unit='m',u='m²';
 let outline,parts,labels,holes=[],answer,steps,hint,wrong,prompt;
 const place=['O terreno de uma escola','A planta de um pátio','A área reservada para um jardim','A superfície de um piso'][variant%4];
 if(type<=3){
  const ht=type===0?w:h,shift=type===2?s:0,tw=type===3?w-2: w,left=type===3?1:shift;
  const upper=[[left,0],[left+tw,0],[w,ht],[0,ht]],lower=rect(0,ht,W,H);
  outline=[[0,ht],[0,ht+H],[W,ht+H],[W,ht],[w,ht],[left+tw,0],[left,0]];
  parts=[lower,upper];answer=W*H+polygonArea(upper);
  labels=[L(W/2,ht+H,W),L(W,ht+H/2,H,'right'),L(left+tw/2,0,tw,'top'),L(0,ht/2,ht,'left')];
  if(type===3)labels.push(L((w+W)/2,ht,W-w,'top'));
  const top=type===0?'quadrado':type===1?'retângulo':type===2?'paralelogramo':'trapézio';
  const f=type===3?'('+tw+' + '+w+') × '+ht+' ÷ 2':w+' × '+ht;
  const description=type===3?'A parte superior tem base menor de '+tw+' m e altura de '+ht+' m. O trecho horizontal à direita mede '+(W-w)+' m.':type===2?'A parte inclinada tem base de '+w+' m e altura perpendicular de '+ht+' m.':'A parte superior mede '+w+' m por '+ht+' m.';
  prompt=place+' tem o formato da figura. A parte de baixo mede '+W+' m por '+H+' m. '+description+' Qual é a área total?';
  hint='Imagine um corte horizontal para separar um retângulo e um '+top+'.';
  steps=[hint,type===3?'Base maior do trapézio: '+W+' − '+(W-w)+' = '+w+' m. Área: '+f+' = '+fmt(polygonArea(upper))+' m².':'Área da parte superior: '+f+' = '+fmt(polygonArea(upper))+' m².','Área de baixo: '+W+' × '+H+' = '+W*H+' m². Somando: '+W*H+' + '+fmt(polygonArea(upper))+' = '+fmt(answer)+' m².'];
  wrong=[W*H,Math.abs(W*H-polygonArea(upper)),W*(H+ht)];
 }else if(type===4){
  // Três retângulos em degraus. Alturas dos dois degraus deduzidas a partir das medidas externas.
  const t=3+c,k=3+a%4,z=3+b%3,T=H+k+z;
  outline=[[0,0],[w,0],[w,z],[w+t,z],[w+t,z+k],[w+t+W,z+k],[w+t+W,T],[0,T]];
  parts=[rect(0,0,w,z),rect(0,z,w+t,k),rect(0,z+k,w+t+W,H)];
  labels=[L(w/2,0,w,'top'),L(w+t/2,z,t,'top'),L(w+t+W/2,z+k,W,'top'),L(0,T/2,T,'left'),L(w+t+W,z+k+H/2,H,'right'),L(w,z/2,z,'right')];
  answer=w*z+(w+t)*k+(w+t+W)*H;
  prompt=place+' tem formato de degraus, com largura total de '+(w+t+W)+' m e altura total de '+T+' m. A faixa mais alta mede '+w+' m de largura. Observe as demais medidas na figura. Qual é a área total?';
  hint='Imagine duas linhas horizontais. Descubra a altura da faixa central pela altura total.';
  steps=[hint,'Altura central: '+T+' − '+z+' − '+H+' = '+k+' m. Larguras: '+w+', '+(w+t)+' e '+(w+t+W)+' m.','Área: '+w+' × '+z+' + '+(w+t)+' × '+k+' + '+(w+t+W)+' × '+H+' = '+answer+' m².'];
  wrong=[(w+t+W)*T,(w+t+W)*H+w*z,(w+t)*k+(w+t+W)*H];
 }else if(type===5){
  const cutW=w,cutH=Math.min(h,H-1);
  outline=[[0,0],[W-cutW,0],[W-cutW,cutH],[W,cutH],[W,H],[0,H]];
  parts=[rect(0,0,W-cutW,cutH),rect(0,cutH,W,H-cutH)];
  labels=[L(W/2,H,W),L(0,H/2,H,'left'),L(W-cutW/2,cutH,cutW,'top'),L(W-cutW,cutH/2,cutH,'right')];
  answer=W*H-cutW*cutH;
  prompt='Uma área retangular de '+W+' m por '+H+' m perdeu um canto de '+cutW+' m por '+cutH+' m, conforme a figura. Quantos metros quadrados restaram?';
  hint='Imagine o retângulo inteiro e retire a área do canto vazio.';
  steps=[hint,'Área inteira: '+W+' × '+H+' = '+W*H+' m². Canto retirado: '+cutW+' × '+cutH+' = '+cutW*cutH+' m².',W*H+' − '+cutW*cutH+' = '+answer+' m².'];
  wrong=[W*H,W*H+cutW*cutH,(W-cutW)*(H-cutH)];
 }else{
  const cw=Math.min(w,W-2),ch=Math.min(h,H-2),l=(W-cw)/2,t=(H-ch)/2;
  outline=rect(0,0,W,H);holes=[rect(l,t,cw,ch)];parts=[rect(0,0,W,t),rect(0,t+ch,W,H-t-ch),rect(0,t,l,ch),rect(l+cw,t,W-l-cw,ch)];
  labels=[L(W/2,H,W),L(0,H/2,H,'left'),L(l+cw/2,t,cw,'top'),L(l+cw,t+ch/2,ch,'height')];
  answer=W*H-cw*ch;
  prompt='O pátio da escola mede '+W+' m por '+H+' m. Um canteiro de '+cw+' m por '+ch+' m não receberá piso. Qual área será pavimentada?';
  hint='Calcule a área de todo o pátio e retire somente o canteiro.';
  steps=[hint,'Pátio inteiro: '+W+' × '+H+' = '+W*H+' m². Canteiro: '+cw+' × '+ch+' = '+cw*ch+' m².',W*H+' − '+cw*ch+' = '+answer+' m².'];
  wrong=[W*H,W*H+cw*ch,(W-cw)*(H-ch)];
 }
 const v=geometry(outline,parts,labels,unit,{holes});
 return {visual:v,answer,prompt,unit:u,hint,wrong,steps,family:'composta-'+type};
}
export function newAreaQuestion(id,c,d,serial,version=0,correct=hash(id)%4,attempt=0){
 const seed=hash(attempt?id+'#'+attempt:id),a=seed%12,b=(seed>>>8)%8,cN=(seed>>>16)%6,variant=version+serial+attempt;
 const type=d===0?(serial+version)%4:d===1?(serial+version)%4:4+(serial+version)%3;
 const item=d===0?makeSimple(type,a,b,variant):makeCompound(type,a,b,cN,variant,d);
 const answer=fmt(item.answer)+' '+item.unit;
 const wrong=[...new Set([...item.wrong,item.answer+1,item.answer+2,item.answer+3,item.answer*2].filter(n=>Number.isFinite(n)&&n>0&&round(n)!==item.answer).map(n=>fmt(n)+' '+item.unit))].filter(x=>x!==answer).slice(0,3);
 if(wrong.length!==3)throw Error('Distratores insuficientes: '+id);
 const options=[...wrong];options.splice(correct,0,answer);
 const mistakes=options.map((o,i)=>i===correct?'':'Você marcou '+o+'. '+item.hint+' Confira cada medida e refaça o cálculo abaixo.');
 return {id,topicId:c.topicId,conceptId:c.id,difficulty:levels[d],prompt:item.prompt,displayPrompt:item.prompt,answer,options,correct,hint:item.hint,reason:item.steps.slice(1).join(' '),visual:item.visual,mistakes,steps:item.steps,family:item.family,expectedArea:item.answer};
}
export function reviseGeometry(chapters,questions){
 const ch=chapters.find(ch=>ch.id==='14'),t=ch.topics.find(t=>t.id==='14-5');
 const old={challenges:t.challenges,finals:ch.finals,balancedFinals:ch.balancedFinals};
 t.legacyBanks=old.challenges;ch.legacyBanks=[...old.balancedFinals,...old.finals];
 const titles=['Áreas de figuras simples','Composição de duas figuras','Área com recortes','Problemas de áreas'];
 const explanations=['Quadrado: lado × lado. Retângulo: comprimento × largura. Paralelogramo: base × altura. Círculo: π × raio × raio.','Imagine uma linha que divide o desenho em dois quadriláteros. Calcule cada área e some. Para o trapézio, some as duas bases, multiplique pela altura e divida por dois.','Imagine a figura inteira e retire apenas a parte que não será coberta.','Observe as medidas externas. Deduzir uma medida que falta pode ajudar a dividir uma figura em partes.'];
 const register=registrarQuestoes(questions,newAreaQuestion);
 for(const [i,c] of t.concepts.entries()){
  c.title=titles[i];c.explain=explanations[i];c.summary=explanations[i];
  c.examples=Array.from({length:3},(_,j)=>register(c.id+'-v17-e'+(j+1),c,j,i+j,i));
  c.training=Array.from({length:3},(_,j)=>register(c.id+'-v17-p'+(j+1),c,j,i+j+1,i));
 }
 t.challenges=Array.from({length:5},(_,v)=>Array.from({length:10},(_,i)=>register(t.id+'-v17-d'+(v+1)+'-q'+(i+1),t.concepts[i%4],i<4?0:i<8?1:2,i,v,(i+v)%4)));
 t.simulation=Array.from({length:40},(_,i)=>register(t.id+'-v17-s-q'+(i+1),t.concepts[i%4],i%10<4?0:i%10<8?1:2,i%10,Math.floor(i/10)));
 const replace=(banks,kind)=>banks.map((bank,v)=>bank.map((q,i)=>q.topicId===t.id?register(ch.id+'-v17-'+kind+(v+1)+'-q'+(i+1),t.concepts[(i+v)%4],levels.indexOf(q.difficulty),i,v,q.correct):q));
 ch.balancedFinals=replace(old.balancedFinals,'b');ch.finals=replace(old.finals,'g');
}
