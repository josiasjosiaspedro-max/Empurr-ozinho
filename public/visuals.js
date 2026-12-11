export const esc=value=>String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const svg=(label,body,view='0 0 360 216')=>`<svg class="diagram" role="img" aria-label="${esc(label)}" viewBox="${view}">${body}</svg>`;
const txt=(x,y,t,attrs='')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#3f365f" font-size="12" ${attrs}>${esc(t)}</text>`;
export function visual(v){
 if(!v)return '';
 const {kind,x,y,z}=v;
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
  return svg(`${v.title}. ${v.labels.map((l,i)=>l+' '+v.values[i]).join(', ')}.`,b);
 }
 if(kind==='bag')return svg(`Sorteio: ${x} bolas azuis, ${y} verdes e ${z} amarelas.`,[x,y,z].map((n,i)=>`<circle cx="${85+95*i}" cy="91" r="31" fill="${['#56a3fa','#4bc8a0','#ffcb60'][i]}"/>`+txt(85+95*i,144,n,'font-size="18" font-weight="700"')).join(''),'0 0 360 176');
 if(kind==='cube'){
  const scale=Math.min(150/x,94/y,94/z), w=x*scale, dx=y*scale*.75, dy=y*scale*.46, h=z*scale;
  const l=(360-w-dx)/2,t=32+dy,r=l+w;
  const path=(points,fill,stroke='#7549d5')=>'<path d="M'+points.map(point=>point.join(' ')).join('L')+'Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
  const segment=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#8058d6" opacity=".7"/>';
  const top=[[l,t],[l+dx,t-dy],[r+dx,t-dy],[r,t]];
  const side=[[r,t],[r+dx,t-dy],[r+dx,t+h-dy],[r,t+h]];
  const front=[[l,t],[r,t],[r,t+h],[l,t+h]];
  let drawing=path(top,'#d9c6ff')+path(side,'#a480ed')+path(front,'#be9df8');
  if(x<=8)for(let i=1;i<x;i++)drawing+=segment(l+w*i/x,t,l+w*i/x,t+h)+segment(l+w*i/x,t,l+w*i/x+dx,t-dy);
  if(y<=8)for(let i=1;i<y;i++)drawing+=segment(l+dx*i/y,t-dy*i/y,r+dx*i/y,t-dy*i/y)+segment(r+dx*i/y,t-dy*i/y,r+dx*i/y,t+h-dy*i/y);
  if(z<=8)for(let i=1;i<z;i++)drawing+=segment(l,t+h*i/z,r,t+h*i/z)+segment(r,t+h*i/z,r+dx,t+h*i/z-dy);
  return svg('Bloco de dimensões '+x+' por '+y+' por '+z,drawing+txt(l+w/2,t+h+18,x)+txt(r+dx/2+14,t+h-dy/2+7,y)+txt(l-15,t+h/2+4,z));
 }
 if(kind==='compound'){
  const secondary=v.subtract?`<rect x="158" y="68" width="57" height="36" fill="#fff" stroke="#9774e9" stroke-width="2" stroke-dasharray="4 3"/>`:`<rect x="245" y="85" width="69" height="53" fill="#c4b0fa" stroke="#835adf" stroke-width="2"/>`;
  return svg(`Peça principal ${x} por ${y}. ${v.subtract?'Recorte':'Anexo'} ${v.w} por ${v.h}.`,`<rect x="67" y="38" width="178" height="100" fill="#ded1ff" stroke="#835adf" stroke-width="2"/>`+secondary+txt(152,161,x)+txt(52,89,y)+txt(v.subtract?186:278,v.subtract?90:115,`${v.w} × ${v.h}`),'0 0 360 188');
 }
 if(kind==='triangle')return svg(`Triângulo com base ${x} e altura ${y}.`,`<path d="M76 153h210L155 34z" fill="#ddd0fd" stroke="#8859e6" stroke-width="2"/><path d="M155 34v119m0-13h13v13" fill="none" stroke="#8859e6" stroke-dasharray="4 2"/>`+txt(179,178,'Base '+x)+txt(127,113,y),'0 0 360 207');
 const gx=Math.min(16,x||6),gy=Math.min(12,y||4),w=205,h=125;
 let b=`<rect x="77" y="33" width="${w}" height="${h}" rx="4" fill="#e2d6ff" stroke="#895be3" stroke-width="2"/>`;
 if(kind==='grid'){
  const deleted=Math.min(gx*gy,z||0);
  for(let i=0;i<deleted;i++)b+=`<rect x="${77+(gx-1-i%gx)*w/gx}" y="${33+Math.floor(i/gx)*h/gy}" width="${w/gx}" height="${h/gy}" fill="#fff"/>`;
  for(let i=1;i<gx;i++)b+=`<path d="M${77+i*w/gx} 33V158" stroke="#ad91ee"/>`;
  for(let i=1;i<gy;i++)b+=`<path d="M77 ${33+i*h/gy}H282" stroke="#ad91ee"/>`;
 }
 return svg(`Retângulo de dimensões ${x} e ${y}`,b+txt(180,181,x)+txt(54,100,y),'0 0 360 205');
}
let count=0;
export function widget(kind){
 const id=++count;
 const frame=(title,html,out)=>`<div class="lab" data-lab="${kind}" data-count="0"><div class="lab-label">${title}</div><div class="lab-stage">${html}</div><output class="lab-out" id="lab-${id}" aria-live="polite">${out}</output></div>`;
 const button=(action,text)=>`<button type="button" class="button subtle compact" data-lab-action="${action}">${text}</button>`;
 if(kind==='ruler')return frame('Régua interativa',`<div class="ruler"><div class="ruler-bar" style="width:40%"></div><div class="ticks">${Array.from({length:11},(_,i)=>`<span>${i}</span>`).join('')}</div></div><label>Ajuste a ponta da fita <input type="range" min="1" max="10" value="4" data-lab-range></label>`,'A fita mede 4 cm.');
 if(kind==='stairs')return frame('Escada de unidades',`<div class="unit-list">${['km','hm','dam','m','dm','cm','mm'].map((u,i)=>`<button class="unit ${i===3?'on':''}" data-lab-action="unit:${i}">${u}</button>`).join('')}</div>`,'1 m = 1 m. Clique em outra unidade.');
 if(kind==='grid'||kind==='compound')return frame('Malha de exploração',`<div class="square-grid ${kind==='compound'?'compound-grid':''}">${Array.from({length:24},(_,i)=>`<button data-lab-action="tile" aria-label="Quadrado ${i+1}" aria-pressed="false"></button>`).join('')}</div>`,'0 quadrados selecionados.');
 if(kind==='outline'||kind==='triangle')return frame(kind==='outline'?'Percorra o contorno':'Duas metades, um retângulo',`<div class="vector">${visual({kind:kind==='outline'?'rect':'triangle',x:6,y:4})}</div>${button('toggle',kind==='outline'?'Destacar a borda':'Compare com o retângulo')}`,'Experimente destacar as partes da figura.');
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
  if(kind==='triangle')lab.querySelector('.vector').innerHTML=on?svg('Retângulo repartido em dois triângulos iguais','<path d="M76 35h210v118H76z" fill="#e8dcff" stroke="#7445d8" stroke-width="2"/><path d="M76 153 286 35" stroke="#7445d8" stroke-width="3"/>'+txt(139,77,'Metade 1')+txt(225,120,'Metade 2')):visual({kind:'triangle',x:6,y:4});
  out.textContent=kind==='outline'?(on?'Dois lados de 6 e dois de 4. Perímetro = 20 unidades.':'Borda pronta para explorar.'):(on?'Os dois triângulos têm a mesma área. Cada um cobre 12 unidades quadradas.':'Base 6 e altura 4.');
 }else if(action==='net'||action==='layer'){
  const equal=kind==='cube', v=lab.querySelector('.vector');
  if(action==='net'){
   const w=equal?48:36,h=equal?48:28, start=85, mid=80;
   const blocks=[[start,mid,w,h],[start+w,mid,48,h],[start+w+48,mid,w,h],[start+2*w+48,mid,48,h],[start+w,mid-w,48,w],[start+w,mid+h,48,w]];
   v.innerHTML=svg('Planificação de seis faces',blocks.map(([x,y,w,h],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${['#c9b5f9','#e0d3ff','#c9b5f9','#e0d3ff','#b299ec','#b299ec'][i]}" stroke="#7648d4" stroke-width="2"/>`).join(''),'0 0 360 180');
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
