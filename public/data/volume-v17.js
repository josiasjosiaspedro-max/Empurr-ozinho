// Questões de volume: dificuldade pela estratégia, não pelo tamanho dos números.
const fmt=n=>new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2,useGrouping:false}).format(n);
const pi=3,round=n=>Math.round(n*100)/100;
const levels=['Fácil','Intermediário','Difícil'];
const hash=s=>{let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;};
const solid=(type,x,y,h)=>({type,x,y,h});
export function solidVolume(s){const {type,x,y,h}=s;switch(type){case 'cube':return x*x*x;case 'box':return x*y*h;case 'prism':return x*y*h/2;case 'cylinder':return pi*x*x*h;case 'cone':return pi*x*x*h/3;case 'pyramid':return x*y*h/3;default:throw Error(type);}}
const term=s=>{const {type,x,y,h}=s;return type==='cube'?x+' × '+x+' × '+x:type==='box'?x+' × '+y+' × '+h:type==='prism'?'('+x+' × '+y+' ÷ 2) × '+h:type==='cylinder'?'3 × '+x+' × '+x+' × '+h:type==='cone'?'3 × '+x+' × '+x+' × '+h+' ÷ 3':x+' × '+y+' × '+h+' ÷ 3';};
const names={cube:'cubo',box:'paralelepípedo',prism:'prisma de base triangular',cylinder:'cilindro',cone:'cone',pyramid:'pirâmide'};
const desc=s=>{const {type,x,y,h}=s;return type==='cube'?'aresta de '+x+' cm':type==='cylinder'||type==='cone'?'raio de '+x+' cm e altura de '+h+' cm':type==='prism'?'base triangular de base '+x+' cm e altura '+y+' cm, e comprimento do prisma de '+h+' cm':type==='pyramid'?'base '+(x===y?'quadrada de lado '+x+' cm':'retangular de '+x+' cm por '+y+' cm')+' e altura perpendicular de '+h+' cm':'comprimento de '+x+' cm, largura de '+y+' cm e altura de '+h+' cm';};
const volumeFormula=s=>({cube:'V = a³; a é a aresta.',box:'V = c × l × h; c é o comprimento, l é a largura e h é a altura.',prism:'V = Aᵦ × h; Aᵦ é a área da base triangular e h é a distância entre as bases. Aᵦ = b × altura do triângulo ÷ 2.',cylinder:'V = π × r² × h; r é o raio e h é a altura. Use π = 3.',cone:'V = (π × r² × h) ÷ 3; r é o raio e h é a altura perpendicular. Use π = 3.',pyramid:'V = (Aᵦ × h) ÷ 3; Aᵦ é a área da base e h é a altura perpendicular.'})[s.type];
function calculationSteps(s,n){
 const {type,x,y,h}=s;
 if(type==='cube')return [volumeFormula(s),'Substitua: V = '+x+' × '+x+' × '+x+'.','Calcule: '+x+' × '+x+' = '+x*x+'; '+x*x+' × '+x+' = '+fmt(n)+' cm³.'];
 const area=type==='prism'?x*y/2:type==='cylinder'||type==='cone'?pi*x*x:x*y;
 const expression=type==='prism'?x+' × '+y+' ÷ 2':type==='cylinder'||type==='cone'?'3 × '+x+' × '+x:x+' × '+y;
 const third=type==='cone'||type==='pyramid';
 return [volumeFormula(s),'Área da base: '+expression+' = '+fmt(area)+' cm².','Multiplique pela altura: '+fmt(area)+' × '+h+' = '+fmt(area*h)+(third?' cm³ (antes de dividir por 3).':' cm³.'),...(third?['Divida por 3: '+fmt(area*h)+' ÷ 3 = '+fmt(n)+' cm³.']:[])];
}

export function volumeQuestion(id,c,d,serial,version=0){
 const seed=hash(id),a=3+seed%7,b=2+(seed>>>8)%6,h=3*(1+(seed>>>16)%4),t=serial+version;
 let parts,subtract=false,prompt, family, hint;
 if(d===0){
  const s=t%2===0?solid('cube',a,a,a):solid('box',a,b,h);parts=[s];family=s.type;
  const p=s.type==='cube'?['Um dado de madeira','Um bloco cúbico','Uma caixa em forma de cubo'][Math.floor(t/2)%3]:['Uma caixa retangular','Um bloco de madeira','Uma embalagem retangular'][Math.floor(t/2)%3];
  prompt=p+' tem '+desc(s)+'. '+(t%3===0?'Quantos centímetros cúbicos ocupa?':'Qual é o seu volume?');
  hint=s.type==='cube'?'Multiplique a aresta três vezes.':'Multiplique comprimento, largura e altura.';
 }else if(d===1){
  const types=['prism','cylinder','cone','pyramid','pyramid'],i=t%5,type=types[i];
  const s=solid(type,type==='prism'?2*a:a,i===3?a:i===4?b+1:b,h);if(i===4&&s.x===s.y)s.y++;
  parts=[s];family=type+(i===3?'-quadrada':i===4?'-retangular':'');
  const contexts=['Uma peça de madeira em forma de prisma triangular','Uma lata cilíndrica','Uma maquete em forma de cone','Uma miniatura de pirâmide','Uma peça em forma de pirâmide'];
  prompt=contexts[i]+' tem '+desc(s)+'. Determine seu volume.';hint=type==='cone'||type==='pyramid'?'Multiplique a área da base pela altura e divida por 3.':type==='prism'?'Calcule a área da base triangular e multiplique pelo comprimento.':'Calcule a área do círculo da base e multiplique pela altura.';
 }else{
  const i=t%5;
  if(i===0){parts=[solid('box',a,a,b),solid('pyramid',a,a,h)];prompt='Uma maquete de torre é formada por um bloco retangular e uma pirâmide de base quadrada apoiada sobre ele. O lado da base comum mede '+a+' cm; o bloco tem altura '+b+' cm e a pirâmide tem altura '+h+' cm. Qual é o volume da maquete?';}
  else if(i===1){parts=[solid('cylinder',a,0,b),solid('cone',a,0,h)];prompt='Uma peça é formada por um cilindro e um cone encaixados pelas bases circulares, de raio '+a+' cm. O cilindro tem altura '+b+' cm e o cone, '+h+' cm. Qual é o volume total?';}
  else if(i===2){parts=[solid('box',a+4,b+2,h),solid('box',a,b,Math.max(2,Math.floor(h/2)))];prompt='Um bloco de madeira tem formato de degrau: o bloco inferior mede '+desc(parts[0])+' e o superior tem '+desc(parts[1])+'. Eles estão unidos sem ocupar o mesmo espaço. Qual é o volume da peça?';}
  else if(i===3){parts=[solid('box',a+4,b+4,h),solid('box',a,b,h)];subtract=true;prompt='Uma peça retangular mede '+desc(parts[0])+'. Foi aberto um furo retangular de '+a+' cm por '+b+' cm que atravessa toda a sua altura. Qual é o volume de material que restou?';}
  else{parts=[solid('box',a+4,h,b+2),solid('prism',a+4,b,h)];prompt='Uma maquete de casa tem um bloco retangular de '+(a+4)+' cm de largura, '+h+' cm de comprimento e '+(b+2)+' cm de altura. O telhado é um prisma de base triangular de base '+(a+4)+' cm, altura '+b+' cm e comprimento '+h+' cm. Qual é o volume total?';}
  family='composicao-'+i;hint=subtract?'Calcule o volume externo e retire o volume do furo.':'Separe mentalmente os dois sólidos, calcule o volume de cada um e some.';
 }
 if(parts.some(s=>s.type==='cone'||s.type==='cylinder'))prompt+=' Use π = 3.';
 const vols=parts.map(s=>round(solidVolume(s))),answer=round(vols[0]+(parts.length===2?(subtract?-vols[1]:vols[1]):0));
 const unit=' cm³',aText=fmt(answer)+unit;
 const s=parts[0];
 const candidates=parts.length===2?[vols[0],vols[1],round(vols[0]+(subtract?1:-1)*vols[1])]:s.type==='cube'?[s.x*s.x,3*s.x,6*s.x*s.x]:s.type==='box'?[s.x*s.y,s.x+s.y+s.h,2*(s.x*s.y+s.x*s.h+s.y*s.h)]:s.type==='prism'?[s.x*s.y*s.h,s.x*s.y/2,s.x*s.h]:s.type==='cylinder'?[round(pi*s.x*s.x),round(2*pi*s.x*s.h),round(answer/3)]:[round(answer*3),round(answer*1.5),round(answer/3)];
 const wrong=[...new Set([...candidates,answer+1,answer+2,answer+3].filter(n=>n>0&&round(n)!==answer).map(n=>fmt(n)+unit))].slice(0,3);
 const correct=seed%4,options=[...wrong];options.splice(correct,0,aText);
 const steps=[hint,...parts.flatMap((s,i)=>[...(parts.length===2?['Parte '+(i+1)+': '+names[s.type]+'.']:[]),...calculationSteps(s,vols[i])]),parts.length===2?fmt(vols[0])+(subtract?' − ':' + ')+fmt(vols[1])+' = '+aText+'.':'Resposta: '+aText+'.'];
 return {id,topicId:c.topicId,conceptId:c.id,difficulty:levels[d],prompt,displayPrompt:prompt,answer:aText,options,correct,hint,reason:steps.slice(1).join(' '),steps,mistakes:options.map((o,i)=>i===correct?'':'Você marcou '+o+'. '+hint),visual:{kind:'volume-v17',parts,subtract,unit:'cm'},family,expectedVolume:answer};
}
export function reviseVolume(chapters,questions){
 const ch=chapters.find(c=>c.id==='15'),t=ch.topics.find(t=>t.id==='15-3');
 t.title='Volumes de sólidos e composições';
 const titles=['Cubo e paralelepípedo','Prismas e cilindros','Cones e pirâmides','Composição de sólidos'];
 const explanations=['O volume mede o espaço ocupado. Cubo: aresta × aresta × aresta. Paralelepípedo: comprimento × largura × altura.','Prisma: área da base × altura do sólido. Se a base é triangular, calcule base × altura do triângulo ÷ 2. Cilindro: π × raio × raio × altura.','Cone e pirâmide ocupam um terço do volume de um cilindro ou prisma com mesma base e altura. Cone: π × raio² × altura ÷ 3. Pirâmide: área da base × altura ÷ 3.','Calcule o volume de cada sólido separadamente. Some os volumes das peças que se unem; subtraia o volume de espaços vazios.'];
 const register=(id,c,d,i,v)=>{const q=volumeQuestion(id,c,d,i,v);questions[id]=q;return q;};
 const conceptIndex=(d,i,v)=>d===0?0:d===1?((i+v)%5<2?1:2):3;
 for(const [i,c] of t.concepts.entries()){
  c.title=titles[i];c.explain=explanations[i];c.summary=explanations[i];
  const d=i===0?0:i===3?2:1,serial=j=>i===0?j:i===1?j%2:i===2?2+j:j;
  c.examples=Array.from({length:3},(_,j)=>register(c.id+'-v17-e'+(j+1),c,d,serial(j),0));
  c.training=Array.from({length:3},(_,j)=>register(c.id+'-v17-p'+(j+1),c,d,serial(j),0));
 }
 t.challenges=Array.from({length:5},(_,v)=>Array.from({length:10},(_,i)=>{const d=i<3?0:i<8?1:2,j=i<3?i:i<8?i-3:i-8;return register(t.id+'-v17-d'+(v+1)+'-q'+(i+1),t.concepts[conceptIndex(d,j,v)],d,j,v);}));
 t.simulation=Array.from({length:40},(_,i)=>{const j=i%10,v=Math.floor(i/10),d=j<3?0:j<8?1:2,k=j<3?j:j<8?j-3:j-8;return register(t.id+'-v17-s-q'+(i+1),t.concepts[conceptIndex(d,k,v)],d,k,v);});
 const replace=(banks,kind)=>banks.map((bank,v)=>bank.map((q,i)=>{if(q.topicId!==t.id)return q;const d=levels.indexOf(q.difficulty);return register(ch.id+'-v17-'+kind+(v+1)+'-q'+(i+1),t.concepts[conceptIndex(d,i,v)],d,i,v);}));
 ch.balancedFinals=replace(ch.balancedFinals,'b');ch.finals=replace(ch.finals,'g');
 // Cubo é uma missão de fundamentos, portanto os seus exercícios não avançam para níveis de composição.
 const cube=ch.topics.find(t=>t.id==='15-2');
 for(const q of Object.values(questions))if(q.topicId===cube.id)q.difficulty='Fácil';
}
