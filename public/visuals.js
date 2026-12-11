export const esc=value=>String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const svg=(label,body,view='0 0 360 216')=>`<svg class="diagram" role="img" aria-label="${esc(label)}" viewBox="${view}" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
const txt=(x,y,t,attrs='')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#3f365f" font-size="12" ${attrs}>${esc(t)}</text>`;
// Todas as medidas de uma figura plana usam a mesma escala.
export function fitDimensions(x,y,maxW=242,maxH=140){
 if(!Number.isFinite(x)||!Number.isFinite(y)||x<=0||y<=0)throw new RangeError('Dimensões inválidas');
 const scale=Math.min(maxW/x,maxH/y);
 return {w:x*scale,h:y*scale,scale};
}
const label=(n,unit)=>unit?n+' '+unit:n;
const rectangle=(x,y,unit,grid=false,removed=0)=>{
 const {w,h}=fitDimensions(x,y), l=(360-w)/2,t=(216-h)/2-5;
 let b='<rect x="'+l+'" y="'+t+'" width="'+w+'" height="'+h+'" fill="#e2d6ff" stroke="#895be3" stroke-width="2"/>';
 if(grid){
  const dx=w/x,dy=h/y, deleted=Math.max(0,Math.min(x*y,removed));
  for(let i=0;i<deleted;i++)b+='<rect x="'+(l+(x-1-i%x)*dx)+'" y="'+(t+Math.floor(i/x)*dy)+'" width="'+dx+'" height="'+dy+'" fill="#fff"/>';
  for(let i=1;i<x;i++)b+='<path d="M'+(l+i*dx)+' '+t+'V'+(t+h)+'" stroke="#ad91ee"/>';
  for(let i=1;i<y;i++)b+='<path d="M'+l+' '+(t+i*dy)+'H'+(l+w)+'" stroke="#ad91ee"/>';
  b+='<rect x="'+l+'" y="'+t+'" width="'+w+'" height="'+h+'" fill="none" stroke="#895be3" stroke-width="2"/>';
 }
 return svg((grid?'Malha de '+x+' colunas e '+y+' linhas':(x===y?'Quadrado':'Retângulo')+' de '+x+' por '+y)+(removed?', '+removed+' quadrados retirados':''),b+txt(l+w/2,t+h+19,label(x,unit))+txt(l-9,t+h/2+4,label(y,unit),'style="text-anchor:end"'));
};
const baseTriangle=(x,y,unit,right=false,compare=false)=>{
 const {w,h}=fitDimensions(x,y),l=(360-w)/2,bottom=(216+h)/2-8,top=bottom-h,apex=right?l:l+w*.4;
 const mark=Math.min(11,h/3,w/3);
 let drawing='<path d="M'+l+' '+bottom+'H'+(l+w)+'L'+apex+' '+top+'Z" fill="#ddd0fd" stroke="#8859e6" stroke-width="2"/>';
 if(compare)drawing='<rect x="'+l+'" y="'+top+'" width="'+w+'" height="'+h+'" fill="#e8dcff" stroke="#7445d8" stroke-width="2"/><path d="M'+apex+' '+top+'L'+(l+w)+' '+bottom+'" stroke="#7445d8" stroke-width="2"/>';
 else drawing+='<path d="M'+apex+' '+top+'V'+bottom+'" fill="none" stroke="#8859e6" stroke-dasharray="4 3"/><path d="M'+apex+' '+(bottom-mark)+'h'+mark+'v'+mark+'" fill="none" stroke="#8859e6"/>';
 return svg((compare?'Retângulo dividido pela diagonal':'Triângulo')+' com base '+x+' e altura '+y,drawing+txt(l+w/2,bottom+20,'Base '+label(x,unit))+txt(right||compare?l-8:apex-7,(top+bottom)/2+4,label(y,unit),'style="text-anchor:end"'));
};
function sideTriangle(a,b,c,unit,unknown=false){
 // Base a, lado esquerdo b, lado direito c; lei dos cossenos.
 const p=(a*a+b*b-c*c)/(2*a), altitude=Math.sqrt(Math.max(0,b*b-p*p));
 if(![a,b,c].every(n=>Number.isFinite(n)&&n>0)||!(altitude>0))return '';
 const min=Math.min(0,p),max=Math.max(a,p),{scale}=fitDimensions(max-min,altitude,202,126);
 const l=(360-(max-min)*scale)/2-min*scale, bottom=(216+altitude*scale)/2-5;
 const r=l+a*scale, ax=l+p*scale, ay=bottom-altitude*scale;
 const mid=(x,y,xx,yy)=>[(x+xx)/2,(y+yy)/2];
 const [lx,ly]=mid(l,bottom,ax,ay),[rx,ry]=mid(r,bottom,ax,ay);
 return svg('Triângulo de lados '+a+', '+b+' e '+(unknown?'desconhecido':c),'<path d="M'+l+' '+bottom+'H'+r+'L'+ax+' '+ay+'Z" fill="#ddd0fd" stroke="#8859e6" stroke-width="2"/>'+txt((l+r)/2,bottom+19,label(a,unit))+txt(lx-12,ly-4,label(b,unit),'style="text-anchor:end"')+txt(rx+12,ry-4,unknown?'?':label(c,unit),'style="text-anchor:start"'));
}
function regularPolygon(n,side,unit){
 const radius=64, points=Array.from({length:n},(_,i)=>[180+radius*Math.cos(-Math.PI/2+i*2*Math.PI/n),100+radius*Math.sin(-Math.PI/2+i*2*Math.PI/n)]);
 return svg('Polígono regular de '+n+' lados de '+side,'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="#ddd0fd" stroke="#8859e6" stroke-width="2"/>'+txt(180,190,n+' lados de '+label(side,unit)));
}
export function boxNet(x,y,z){
 const {scale}=fitDimensions(2*(x+y),z+2*y,260,156),w=x*scale,d=y*scale,h=z*scale,l=(360-2*(w+d))/2,t=(216-h)/2;
 const blocks=[[l,t,w,h],[l+w,t,d,h],[l+w+d,t,w,h],[l+2*w+d,t,d,h],[l,t-d,w,d],[l,t+h,w,d]];
 return svg('Planificação de caixa '+x+' por '+y+' por '+z,blocks.map(([a,b,c,d],i)=>'<rect x="'+a+'" y="'+b+'" width="'+c+'" height="'+d+'" fill="'+['#c9b5f9','#e0d3ff','#c9b5f9','#e0d3ff','#b299ec','#b299ec'][i]+'" stroke="#7648d4" stroke-width="1.5"/>').join(''));
}

function geometryV17(v){
 const unit=v.unit,fill='#ded1ff',stroke='#7950c8';
 if(v.radius){const r=70;return svg('Círculo de raio '+v.radius+' '+unit,'<circle cx="180" cy="99" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/><path d="M180 99H250" stroke="'+stroke+'" stroke-width="1.7"/><circle cx="180" cy="99" r="3" fill="'+stroke+'"/>'+txt(215,90,label(v.radius,unit)));}
 const xs=v.outline.map(p=>p[0]),ys=v.outline.map(p=>p[1]),minX=Math.min(...xs),minY=Math.min(...ys);
 const {scale}=fitDimensions(Math.max(...xs)-minX,Math.max(...ys)-minY,210,132);
 const ox=(360-(Math.max(...xs)-minX)*scale)/2-minX*scale,oy=(216-(Math.max(...ys)-minY)*scale)/2-minY*scale;
 const X=x=>ox+x*scale,Y=y=>oy+y*scale;
 const path=p=>'M'+p.map(([x,y])=>X(x)+' '+Y(y)).join('L')+'Z';
 let body='<path d="'+path(v.outline)+(v.holes||[]).map(path).join('')+'" fill="'+fill+'" fill-rule="evenodd" stroke="'+stroke+'" stroke-width="2" stroke-linejoin="round"/>';
 if(v.reveal)body=v.parts.map((p,i)=>'<path d="'+path(p)+'" fill="'+['#d9c8ff','#a6e5ce','#ffe1a3','#b5ddfa'][i%4]+'" stroke="'+stroke+'" stroke-width="1.5"/>').join('')+'<path d="'+path(v.outline)+(v.holes||[]).map(path).join('')+'" fill="none" stroke="'+stroke+'" stroke-width="2"/>';
 if(v.height){const [a,b,c,d]=v.height,m=Math.min(9,scale);body+='<path d="M'+X(a)+' '+Y(b)+'L'+X(c)+' '+Y(d)+'m0 -'+m+'h'+m+'v'+m+'" fill="none" stroke="'+stroke+'" stroke-dasharray="4 3"/>';}
 for(const l of v.labels){const x=X(l.x),y=Y(l.y),t=label(l.n,unit);if(l.anchor==='left')body+=txt(x-8,y+4,t,'style="text-anchor:end"');else if(l.anchor==='right'||l.anchor==='height')body+=txt(x+8,y+4,t,'style="text-anchor:start"');else body+=txt(x,y+(l.anchor==='top'?-8:17),t);}
 return svg('Figura geométrica com medidas em '+unit,body);
}


function volumeV17(v){
 const parts=v.parts,stroke='#6542aa',colors=['#ded0fa','#b69be9','#e9dfff'], u=v.unit||'cm';
 const draw=(s,ox,oy,k)=>{
  const {type,x,y,h}=s, w=x*k,d=(y||x)*k*.45,H=(type==='cube'?x:h)*k;
  const P=(pts,fill)=>'<polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.3" stroke-linejoin="round"/>';
  const X=ox-w/2,Y=oy,dim=(a,b,n)=>txt(a,b,n+' '+u);
  if(type==='cylinder'||type==='cone'){
   const R=x*k,ry=Math.max(3,R*.25),top=Y-H;
   let b=type==='cylinder'?'<path d="M'+(ox-R)+' '+top+'V'+Y+'A'+R+' '+ry+' 0 0 0 '+(ox+R)+' '+Y+'V'+top+'Z" fill="'+colors[0]+'" stroke="'+stroke+'"/><ellipse cx="'+ox+'" cy="'+top+'" rx="'+R+'" ry="'+ry+'" fill="'+colors[2]+'" stroke="'+stroke+'"/>':'<path d="M'+ox+' '+top+'L'+(ox-R)+' '+Y+'A'+R+' '+ry+' 0 0 0 '+(ox+R)+' '+Y+'Z" fill="'+colors[0]+'" stroke="'+stroke+'"/><path d="M'+(ox-R)+' '+Y+'A'+R+' '+ry+' 0 0 1 '+(ox+R)+' '+Y+'" fill="none" stroke="'+stroke+'" stroke-dasharray="3 3"/>';
   const z=type==='cylinder'?top:Y;
   return b+'<path d="M'+ox+' '+z+'H'+(ox+R)+'" stroke="'+stroke+'"/><circle cx="'+ox+'" cy="'+z+'" r="2" fill="'+stroke+'"/>'+dim(ox+R/2,z-7,x)+dim(ox+R+23,(top+Y)/2,h);
  }
  if(type==='pyramid'){
   const a=[X,Y],b=[X+w,Y],c=[X+w+d,Y-d*.65],e=[X+d,Y-d*.65],top=[ox+d/2,Y-d*.325-H];
   return P([a,b,top],colors[0])+P([b,c,top],colors[1])+'<path d="M'+top.join(' ')+'L'+(ox+d/2)+' '+(Y-d*.325)+'" stroke="'+stroke+'" stroke-dasharray="3 3"/>'+dim(ox,Y+15,x)+dim(X+w+d+10,Y-d*.325,y)+dim(top[0]+14,top[1]+H/2,h);
  }
  if(type==='prism'){
   const dep=h*k*.45, rise=h*k*.30, ht=y*k,a=[X,Y],b=[X+w,Y],c=[ox,Y-ht],A=[X+dep,Y-rise],B=[X+w+dep,Y-rise],C=[ox+dep,Y-ht-rise];
   return P([a,c,C,A],colors[2])+P([c,b,B,C],colors[1])+P([a,b,c],colors[0])+'<path d="M'+ox+' '+(Y-ht)+'V'+Y+'" stroke="'+stroke+'" stroke-dasharray="3 3"/>'+dim(ox,Y+15,x)+dim(ox-14,Y-ht/2,y)+dim(X+w+dep/2+10,Y-rise/2+14,h);
  }
  const a=[X,Y],b=[X+w,Y],c=[X+w,Y-H],e=[X,Y-H],A=[X+d,Y-d*.65],B=[X+w+d,Y-d*.65],C=[X+w+d,Y-H-d*.65],E=[X+d,Y-H-d*.65];
  return P([e,c,C,E],colors[2])+P([b,c,C,B],colors[1])+P([a,b,c,e],colors[0])+dim(ox,Y+15,x)+dim(X-15,Y-H/2,type==='cube'?x:h)+dim(X+w+d/2+13,Y-d*.325+12,y);
 };
 const span=s=>s.type==='cone'||s.type==='cylinder'?2*s.x:s.x+.45*(s.type==='prism'?s.h:s.y);
 const rise=s=>s.type==='prism'?s.y+.3*s.h:(s.type==='cube'?s.x:s.h)+.3*(s.y||0);
 const maxW=Math.max(...parts.map(span)),maxH=Math.max(...parts.map(rise));
 const k=Math.min(parts.length===1?155/maxW:105/maxW,125/maxH);
 if(parts.length===1)return svg('Sólido com dimensões em '+u,draw(parts[0],165,165,k));
 return svg('Composição de dois sólidos com medidas em '+u,draw(parts[0],75,155,k)+txt(180,100,v.subtract?'−':'+','font-size="24"')+draw(parts[1],240,155,k)+txt(180,195,v.subtract?'Sólido externo e parte retirada':'Partes que formam o sólido'));
}

export function visual(v){
 if(v?.kind==='volume-v17')return volumeV17(v);
 if(v?.kind==='geometry-v17')return geometryV17(v);
 if(!v)return '';
 const {kind,x,y,z}=v;
 if(kind==='rect'||kind==='grid')return rectangle(x,y,v.unit,kind==='grid',z||0);
 if(kind==='triangle-sides')return sideTriangle(x,y,z,v.unit,v.unknown);
 if(kind==='polygon')return regularPolygon(x,y,v.unit);
 if(kind==='net')return boxNet(x,y,z);
 if(kind==='table')return `<table class="data-table"><caption>${esc(v.title)}</caption><thead><tr><th scope="col">Categoria</th><th scope="col">${esc(v.axis||'Quantidade')}</th></tr></thead><tbody>${v.labels.map((label,i)=>`<tr><th scope="row">${esc(label)}</th><td>${v.values[i]}</td></tr>`).join('')}</tbody></table>`;
 if(kind==='bars'||kind==='line'){
  const max=Math.max(...v.values), step=v.step||Math.max(1,Math.ceil(max/5)), height=Math.ceil(max/step)*step, px=i=>86+i*220/(v.values.length-1), py=n=>166-125*n/height;
  const ticks=Array.from({length:height/step+1},(_,i)=>i*step);
  let b=txt(180,19,v.title||'Dados da atividade','font-weight="700"');
  b+=ticks.map(n=>`<path d="M53 ${py(n)}H329" stroke="#dcd5f0"/>`+txt(38,py(n)+4,n)).join('');
  b+=`<path d="M53 37v129h276" fill="none" stroke="#8d83a7"/>`;
  if(kind==='line')b+=`<polyline points="${v.values.map((n,i)=>px(i)+','+py(n)).join(' ')}" fill="none" stroke="#7549df" stroke-width="4"/>`;
  const colors=['#8358e8','#4891dc','#36a991','#e19446'];
  b+=v.values.map((n,i)=>kind==='line'?`<circle cx="${px(i)}" cy="${py(n)}" r="5" fill="#7549df"/>`: `<rect x="${px(i)-20}" y="${py(n)}" width="40" height="${166-py(n)}" rx="2" fill="${colors[i%4]}"/>`).join('');
  b+=v.labels.map((l,i)=>txt(px(i),188,l)).join('');
  b+=v.values.map((n,i)=>txt(px(i),py(n)-8,n,'font-weight="700"')).join('');
  if(v.axis)b+=txt(14,103,v.axis,'transform="rotate(-90 14 103)"');
  return svg(`${v.title}. ${v.labels.map((l,i)=>l+' '+v.values[i]).join(', ')}.`,b);
 }
 if(kind==='bag')return svg(`Sorteio: ${x} bolas azuis, ${y} verdes e ${z} amarelas.`,[x,y,z].map((n,i)=>`<circle cx="${85+95*i}" cy="91" r="31" fill="${['#56a3fa','#4bc8a0','#ffcb60'][i]}"/>`+txt(85+95*i,144,n,'font-size="18" font-weight="700"')).join(''),'0 0 360 176');
 if(kind==='cube'){
  const scale=Math.min(250/(x+.75*y),135/(z+.46*y)), w=x*scale, dx=y*scale*.75, dy=y*scale*.46, h=z*scale;
  const l=(360-w-dx)/2,t=(216-h-dy)/2+dy-6,r=l+w;
  const path=(points,fill,stroke='#7549d5')=>'<path d="M'+points.map(point=>point.join(' ')).join('L')+'Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
  const segment=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#8058d6" opacity=".7"/>';
  const top=[[l,t],[l+dx,t-dy],[r+dx,t-dy],[r,t]];
  const side=[[r,t],[r+dx,t-dy],[r+dx,t+h-dy],[r,t+h]];
  const front=[[l,t],[r,t],[r,t+h],[l,t+h]];
  let drawing=path(top,'#d9c6ff')+path(side,'#a480ed')+path(front,'#be9df8');
  if(v.cells!==false)for(let i=1;i<x;i++)drawing+=segment(l+w*i/x,t,l+w*i/x,t+h)+segment(l+w*i/x,t,l+w*i/x+dx,t-dy);
  if(v.cells!==false)for(let i=1;i<y;i++)drawing+=segment(l+dx*i/y,t-dy*i/y,r+dx*i/y,t-dy*i/y)+segment(r+dx*i/y,t-dy*i/y,r+dx*i/y,t+h-dy*i/y);
  if(v.cells!==false)for(let i=1;i<z;i++)drawing+=segment(l,t+h*i/z,r,t+h*i/z)+segment(r,t+h*i/z,r+dx,t+h*i/z-dy);
  return svg('Bloco de dimensões '+x+' por '+y+' por '+z,drawing+txt(l+w/2,t+h+18,label(x,v.unit))+txt(r+dx/2+10,t+h-dy/2+9,label(y,v.unit),'style="text-anchor:start"')+txt(l-9,t+h/2+4,label(z,v.unit),'style="text-anchor:end"')+(v.removedLayers?txt(180,16,'Antes de retirar '+v.removedLayers+' camada(s)'):''));
 }
 if(kind==='compound'){
  const W=v.w,H=v.h,subtract=v.subtract;
  const {scale}=fitDimensions(subtract?x:x+W,Math.max(y,H),220,136);
  const w=x*scale,h=y*scale,sw=W*scale,sh=H*scale,l=(360-(subtract?w:w+sw))/2,t=(216-h)/2-6;
  const sl=subtract?l+(w-sw)/2:l+w,st=subtract?t+(h-sh)/2:t+h-sh;
  const main='<rect x="'+l+'" y="'+t+'" width="'+w+'" height="'+h+'" fill="#ded1ff" stroke="#835adf" stroke-width="2"/>';
  const small='<rect x="'+sl+'" y="'+st+'" width="'+sw+'" height="'+sh+'" fill="'+(subtract?'#fff':'#c4b0fa')+'" stroke="#835adf" stroke-width="2"'+(subtract?' stroke-dasharray="4 3"':'')+'/>';
  const unit=v.unit;
  return svg('Peça principal '+x+' por '+y+'. '+(subtract?'Recorte':'Anexo')+' '+W+' por '+H,main+small+txt(l+w/2,t+h+18,label(x,unit))+txt(l-8,t+h/2+4,label(y,unit),'style="text-anchor:end"')+txt(sl+sw/2,st-8,(subtract?'Recorte ':'Anexo ')+W+' × '+H+(unit?' '+unit:'')));
 }
 if(kind==='triangle')return baseTriangle(x,y,v.unit,v.right,v.compare);
 return '';

}
let count=0;
export function widget(kind){
 const id=++count;
 const frame=(title,html,out)=>`<div class="lab" data-lab="${kind}" data-count="0"><div class="lab-label">${title}</div><div class="lab-stage">${html}</div><output class="lab-out" id="lab-${id}" aria-live="polite">${out}</output></div>`;
 const button=(action,text)=>`<button type="button" class="button subtle compact" data-lab-action="${action}">${text}</button>`;
 if(kind==='ruler')return frame('Régua interativa',`<div class="ruler"><div class="ruler-bar" style="width:40%"></div><div class="ticks">${Array.from({length:11},(_,i)=>`<span>${i}</span>`).join('')}</div></div><label>Ajuste a ponta da fita <input type="range" min="1" max="10" value="4" data-lab-range></label>`,'A fita mede 4 cm.');
 if(kind==='stairs')return frame('Escada de unidades',`<div class="unit-list">${['km','hm','dam','m','dm','cm','mm'].map((u,i)=>`<button class="unit ${i===3?'on':''}" data-lab-action="unit:${i}">${u}</button>`).join('')}</div>`,'1 m = 1 m. Clique em outra unidade.');
 if(kind==='grid'||kind==='compound')return frame('Malha de exploração',`<div class="square-grid ${kind==='compound'?'compound-grid':''}">${Array.from({length:24},(_,i)=>`<button data-lab-action="tile" aria-label="Quadrado ${i+1}" aria-pressed="false"></button>`).join('')}</div>`,'0 quadrados selecionados.');
 if(kind==='outline'||kind==='triangle')return frame(kind==='outline'?'Percorra o contorno':'Duas metades, um retângulo',`<div class="vector">${visual({kind:kind==='outline'?'rect':'triangle',x:6,y:4,right:true})}</div>${button('toggle',kind==='outline'?'Destacar a borda':'Compare com o retângulo')}`,'Experimente destacar as partes da figura.');
 if(kind==='cube'||kind==='cuboid')return frame('Sólido, camadas e planificação',`<div class="vector">${visual({kind:'cube',x:4,y:kind==='cube'?4:3,z:kind==='cube'?4:2})}</div><div class="row wrap">${button('layer','Ver camada')}${button('net','Abrir planificação')}</div>`,'Explore as faces e as camadas.');
 if(kind==='water')return frame('Encha o recipiente',`<div class="beaker"><div style="height:30%"></div><span>1 000 mL</span></div><label>Quantidade de água <input type="range" min="0" max="1000" step="50" value="300" data-lab-range></label>`,'300 mL de 1 000 mL.');
 if(kind==='balance')return frame('Balança de cozinha',`<div class="balance">⚖️ <b>300 g</b></div><label>Quantidade na balança <input type="range" min="0" max="1000" step="50" value="300" data-lab-range></label>`,'300 g = 0,3 kg.');
 if(kind==='table'||kind==='bars'||kind==='line')return frame('Dados que você controla',`<div class="vector">${visual({kind,values:[4,6,8],labels:['A','B','C'],title:'Contagem por grupo'})}</div><label>Altere o grupo B <input type="range" min="1" max="12" value="6" data-lab-range></label>`,'Grupo B tem 6 registros.');
 return frame('Laboratório do acaso',`<div class="dice-result">🎲</div><div class="row wrap">${button('dice','Lançar dado')}${button('coin','Lançar moeda')}${button('wheel','Girar roleta')}${button('bag','Sortear bola')}</div>`,'Escolha um experimento e compare os resultados.');
}
export function labAction(target){
 const lab=target.closest('.lab'), action=target.dataset.labAction, out=lab.querySelector('output'), kind=lab.dataset.lab;
 if(action==='tile'){
  target.setAttribute('aria-pressed',target.getAttribute('aria-pressed')!=='true');
  out.textContent=`${lab.querySelectorAll('[aria-pressed="true"]').length} quadrados selecionados.`;
 }else if(action.startsWith('unit:')){
  const i=+action.slice(5); lab.querySelector('.on').classList.remove('on'); target.classList.add('on');
  out.textContent=`1 m = ${[0.001,0.01,0.1,1,10,100,1000][i].toLocaleString('pt-BR')} ${target.textContent}.`;
 }else if(action==='toggle'){
  const on=lab.classList.toggle('highlight');
  if(kind==='triangle')lab.querySelector('.vector').innerHTML=baseTriangle(6,4,undefined,true,on);
  out.textContent=kind==='outline'?(on?'Dois lados de 6 e dois de 4. Perímetro = 20 unidades.':'Borda pronta para explorar.'):(on?'Os dois triângulos têm a mesma área. Cada um cobre 12 unidades quadradas.':'Base 6 e altura 4.');
 }else if(action==='net'||action==='layer'){
  const equal=kind==='cube', v=lab.querySelector('.vector');
  if(action==='net'){
   v.innerHTML=boxNet(4,equal?4:3,equal?4:2);
   out.textContent='Seis faces. Faces opostas aparecem em pares de mesma cor.';
  }else{
   const layer=Number(lab.dataset.count)%(equal?4:2)+1;
   lab.dataset.count=layer;
   v.innerHTML=visual({kind:'cube',x:4,y:equal?4:3,z:layer});
   out.textContent=`${layer} camada(s) de ${equal?16:12} cubinhos: ${layer*(equal?16:12)} cubinhos ao todo.`;
  }
 }else{
  const outcomes={dice:['⚀','⚁','⚂','⚃','⚄','⚅'],coin:['Cara','Coroa'],wheel:['Azul','Verde','Vermelho','Amarelo'],bag:['🔵 Azul','🔵 Azul','🟢 Verde','🟡 Amarela']};
  const items=outcomes[action], result=items[Math.floor(Math.random()*items.length)], counts=lab.dataCounts??=(new Map());
  const key=action+' '+result;counts.set(key,(counts.get(key)||0)+1);
  lab.querySelector('.dice-result').textContent=result;
  out.textContent='Resultado: '+result+'. Frequências: '+Array.from(counts).filter(([k])=>k.startsWith(action+' ')).map(([k,n])=>k.slice(action.length+1)+' × '+n).join(' · ')+'.';
 }
}
export function labRange(input){
 const lab=input.closest('.lab'), n=Number(input.value), out=lab.querySelector('output'), kind=lab.dataset.lab;
 if(kind==='ruler'){lab.querySelector('.ruler-bar').style.width=n*10+'%';out.textContent=`A fita mede ${n} cm.`;}
 else if(kind==='water'){lab.querySelector('.beaker div').style.height=n/10+'%';out.textContent=`${n} mL de 1 000 mL.`;}
 else if(kind==='balance'){lab.querySelector('.balance b').textContent=n+' g';out.textContent=`${n} g = ${(n/1000).toLocaleString('pt-BR')} kg.`;}
 else {lab.querySelector('.vector').innerHTML=visual({kind,values:[4,n,8],labels:['A','B','C'],title:'Contagem por grupo'});out.textContent=`Grupo B tem ${n} registros.`;}
}
