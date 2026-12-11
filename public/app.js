import {storedSession,accountSnapshot,remember,cacheAccount,removeAccountCache,authenticate,renew,logout,fetchProgress,putProgress,mergeProgress,access,authenticateKey} from './data/cloud.js';
import {optionOrder,latestPercent,adaptiveQuestion,adaptiveLevel} from './data/improvements.js';
import {chapters,topics,concepts,byChapter,byTopic,byConcept,questions} from './data/catalog.js';
import {teachingFor,teachingVisualFor} from './data/teaching.js';
import {studyStrategy} from './data/pedagogy.js';
import {referenceFor} from './data/video-resources.js';
import {icon as I} from './data/icons.js';
import {esc as E,visual,widget,labAction,labRange} from './visuals.js';
import {avatars,base,badges,best,clean,completion,finish,getDraft,isAnswer,level,load,logError,makeId,missionCount,performance,priorities,reviewEvidence,save,status,sums,total} from './data/state.js';

const root=document.querySelector('#app'), dialog=document.querySelector('#dialog');
let session=storedSession(), snapshot=session?accountSnapshot(session.user.id):null, ready=false, syncStatus='Conectando…', syncTimer, syncing=false, syncAgain=false;
let s=snapshot?clean(snapshot.progress):base(), activeRoute='', pendingInstall, notice, checked, selected=null, hint=false, reviewId='', mobileOpen=false;
let adaptive=null;
const filters={chapter:'',topic:'',concept:'',difficulty:'',source:'',reviewed:''};
const tabList=[['learn','book','Aprendendo'],['examples','spark','Vamos resolver juntos'],['practice','pencil','Hora de praticar'],['video','play','Aprofundando'],['summary','bookmark','Resumo'],['challenge','trophy','Desafio de aprendizagem'],['performance','chart','Meu desempenho']];
const navItems=[['','map','Mapa da Jornada'],['jornada','chart','Minha Jornada'],['avaliacoes','trophy','Avaliações'],['erros','book','Aprendendo com meus erros'],['ajuda','heart','Preciso de um Empurrãozinho']];
const num=n=>new Intl.NumberFormat('pt-BR').format(n);
const bar=(val,max=100)=>`<span class="progress" role="progressbar" aria-label="Progresso" aria-valuemin="0" aria-valuenow="${val}" aria-valuemax="${max}"><span style="width:${Math.min(100,100*val/max)}%"></span></span>`;
const button=(action,label,cls='button primary',icon='',extra='')=>`<button type="button" class="${cls}" data-action="${action}" ${extra}>${icon?I(icon,18):''}${label}</button>`;
const link=(path,label,cls='button secondary',icon='')=>`<a class="${cls}" href="#${E(path)}">${icon?I(icon,18):''}${label}</a>`;
const topicPath=(t,tab='learn',c=t.concepts[0])=>`missao/${t.id}/${tab}/${c.id}`;
const banner=(icon,kicker,title,desc,side='')=>`<header class="page-heading"><div class="heading-symbol">${I(icon,27)}</div><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${desc}</p></div>${side}</header>`;
const mascot=(msg,mood='')=>`<aside class="mascot-note ${mood}"><img src="./assets/mascot${mood==='happy'?'-happy':mood==='thoughtful'?'-thoughtful':''}.webp" alt="Empurrão, o mascote azul"><div><strong>Empurrão</strong><p>${msg}</p></div></aside>`;
const heading=(title,sub,side='')=>`<div class="section-heading"><div><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</div>${side}</div>`;
const tag=(text,cls='')=>`<span class="tag ${cls}">${text}</span>`;
const bigEmpty=(icon,title,desc,cta='')=>`<div class="panel empty"><span class="heading-symbol">${I(icon,27)}</span><h2>${title}</h2><p>${desc}</p>${cta}</div>`;
const back=(path,label)=>link(path,label,'backlink','back');
const profileButton=()=>button('perfil',`<span class="avatar">${avatars[s.profile.avatar]}</span><span class="profile-name"><b>${E(s.profile.name||'Explorador')}</b><small id="sync-status">${E(syncStatus)}</small></span>${I('down',15)}`,'profile-control','','aria-label="Meu perfil"');
const streakString=(ch)=>`${sums(s,ch).done} de ${ch.topics.length} concluídas`;
function persist(){if(s.resume)s.study[s.resume.conceptId]={...s.resume};if(!session||!ready)return;try{snapshot={progress:structuredClone(s),revision:snapshot?.revision||0,dirty:true,at:Date.now()};cacheAccount(session.user.id,snapshot);syncStatus='Salvo neste aparelho';updateSync();clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncCloud(),600);}catch{toast('Não foi possível salvar neste aparelho. Exporte seu progresso.');}}
function updateSync(){for(const el of document.querySelectorAll('#sync-status,#account-sync'))el.textContent=syncStatus;}
async function syncCloud(initial=false){
 if(!session||!ready&&!initial)return false;if(syncing){syncAgain=true;return false;}syncing=true;
 const uid=session.user.id;try{
  if(!navigator.onLine)throw Error('Sem internet');session=await renew(session);remember(session);
  let remote=await fetchProgress(session);if(session?.user.id!==uid)return false;
  let local=snapshot;
  if(remote?.progress&&remote.progress.geometryEpoch!==17){const fresh=clean(remote.progress);const progress=local?.progress?.geometryEpoch===17?mergeProgress(fresh,local.progress,true):fresh;local=snapshot={progress,revision:remote.revision,dirty:true,at:Date.now()};s=progress;cacheAccount(uid,snapshot);}
  if(!local?.dirty){if(remote&&remote.revision!==local?.revision){s=clean(remote.progress);snapshot={progress:s,revision:remote.revision,dirty:false,at:Date.parse(remote.updated_at)};cacheAccount(uid,snapshot);}else if(!local){s=base();snapshot={progress:s,revision:0,dirty:false,at:0};cacheAccount(uid,snapshot);}}
  else {let progress=remote&&remote.revision!==local.revision?mergeProgress(remote.progress,local.progress,local.at>=Date.parse(remote.updated_at)):clean(local.progress);
   let result=await putProgress(session,progress,remote?.revision||0);
   if(!result){remote=await fetchProgress(session);progress=remote?mergeProgress(remote.progress,local.progress,local.at>=Date.parse(remote.updated_at)):local.progress;result=await putProgress(session,progress,remote?.revision||0);}
   if(!result)throw Error('Outra sincronização em andamento');
   if(snapshot===local){s=clean(progress);snapshot={progress:s,revision:result.revision,dirty:false,at:Date.parse(result.updated_at)};cacheAccount(uid,snapshot);}
   else{snapshot={...snapshot,revision:result.revision,progress:mergeProgress(progress,snapshot.progress,true)};s=clean(snapshot.progress);cacheAccount(uid,snapshot);syncAgain=true;}
  }
  syncStatus='Sincronizado';ready=true;return true;
 }catch(e){if(session?.kind==='key'&&e.status===401){remember(null);session=null;ready=false;s=base();snapshot=null;dialog.close();authMessage='Chave desativada ou substituída. Procure seu professor.';render();return false;}syncStatus='Sem sincronização · salvo no aparelho';if(initial&&snapshot){ready=true;}if(!snapshot&&initial)syncStatus='Não foi possível carregar a conta. Tente novamente.';return false;}
 finally{syncing=false;updateSync();if(syncAgain){syncAgain=false;clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncCloud(),700);}}
}
let authMode='key',authBusy=false,authMessage='',adminSession=null,adminRows=[],adminCode='',adminMessage='',adminFilter='';
const studentName=()=>String(session?.user.name||s.profile.name||'Explorador').trim().split(/\s+/)[0]||'Explorador';
function authScreen(){root.innerHTML=`<main id="main" class="auth-page"><section class="auth-card panel"><img src="./assets/icone-oficial-192-v13.png" width="80" height="80" alt=""><h1>Empurrãozinho</h1><p>Pequenos passos, grandes conquistas!</p>${session?`<p role="status">${E(syncStatus)}</p>${button('auth-retry','Tentar novamente')}${button('auth-signout','Usar outra conta','button secondary')}`:`<form id="auth-form">${authMode==='key'?'<label>Minha chave de acesso<input name="code" type="password" required autocomplete="current-password" autocapitalize="characters" placeholder="EMP-…"></label>':'<label>E-mail<input name="email" type="email" autocomplete="username" required></label><label>Senha<input name="password" type="password" autocomplete="current-password" required></label>'}<button class="button primary" type="submit" ${authBusy?'disabled':''}>${authBusy?'Conectando…':authMode==='key'?'Começar minha aventura':'Entrar'}</button><p class="auth-notice" role="status">${E(authMessage)}</p></form>${authMode==='key'?'<small>Esqueceu sua chave? Procure seu professor.</small><button class="button subtle" data-action="auth-admin">Área do administrador</button><button class="button subtle" data-action="auth-legacy">Conta antiga</button>':'<button class="button secondary" data-action="auth-key">Voltar ao acesso por chave</button>'}`}</section></main>`;}
async function adminCall(action,data={}){adminSession=await renew(adminSession);return access(action,data,adminSession.access_token);}
async function adminRefresh(){adminRows=await adminCall('admin-list');}
function adminScreen(){
 const visible=adminRows.filter(r=>(r.name+' '+r.class_name).toLocaleLowerCase('pt-BR').includes(adminFilter.toLocaleLowerCase('pt-BR')));
 root.innerHTML=`<main id="main" class="content admin-page"><header class="section-heading"><div><h1>Área do administrador</h1><p>Gerencie os estudantes e acompanhe a aprendizagem.</p></div>${button('admin-exit','Sair','button secondary')}</header>
 <div class="stats-grid">${metric('Estudantes',adminRows.length,'flag')}${metric('Ativos',adminRows.filter(r=>r.active).length,'check')}</div>
 <section class="panel"><h2>Cadastrar estudante</h2><form id="admin-form" class="admin-form"><label>Nome<input name="name" required maxlength="120"></label><label>Turma<input name="class_name" maxlength="60"></label><button class="button primary" type="submit">Gerar chave</button></form><p role="status">${E(adminMessage)}</p><details><summary>Importar lista do Excel</summary><p>Copie duas colunas (nome e turma, sem cabeçalho) do Excel e cole abaixo. As chaves são exibidas uma única vez.</p><form id="admin-import"><label>Nome e turma (separados por tabulação)<textarea name="rows" rows="5" required maxlength="20000"></textarea></label><button class="button secondary" type="submit">Gerar chaves da lista</button></form></details>${adminCode?`<div class="admin-key"><strong>Copie e entregue somente ao estudante:</strong><output>${E(adminCode)}</output>${button('admin-copy','Copiar chave','button primary')}${button('admin-hide','Ocultar','button secondary')}</div>`:''}</section>
 <section class="panel"><h2>Estudantes</h2><form id="admin-filter" class="admin-form"><label>Buscar nome ou turma<input name="filter" value="${E(adminFilter)}"></label><button class="button secondary" type="submit">Buscar</button></form>
 <div class="admin-list">${visible.map(r=>{const state=clean(r.progress);return `<article class="admin-student"><div><h3>${E(r.name)}</h3><p>${E(r.class_name||'Sem turma')} · ${r.active?'Ativo':'Bloqueado'} · ${total(state)} XP · ${completion(state)}% estudado · ${missionCount(state)} missões</p></div><div class="row wrap">${button('admin-edit','Editar','button secondary','','data-id="'+E(r.id)+'"')}${button('admin-rotate','Nova chave','button secondary','','data-id="'+E(r.id)+'"')}${button('admin-toggle',r.active?'Bloquear':'Reativar','button secondary','','data-id="'+E(r.id)+'"')}</div></article>`;}).join('')||'<p>Nenhum estudante encontrado.</p>'}</div></section></main>`;
}
async function adminAction(action,id){const r=adminRows.find(x=>x.id===id);try{
 if(action==='admin-exit'){try{await logout(adminSession);}catch{}adminSession=null;adminRows=[];adminCode='';authMode='key';render();return;}
 if(action==='admin-copy'){await navigator.clipboard.writeText(adminCode);toast('Chave copiada.');return;}
 if(action==='admin-hide'){adminCode='';render();return;}
 if(!r)return;
 if(action==='admin-edit'){const name=prompt('Nome do estudante',r.name);if(name===null)return;const class_name=prompt('Turma',r.class_name);if(class_name===null)return;await adminCall('admin-edit',{id,name,class_name});}
 if(action==='admin-rotate'){if(!confirm('Substituir a chave? A anterior deixará de funcionar.'))return;adminCode=(await adminCall('admin-rotate',{id})).code;}
 if(action==='admin-toggle'){if(!confirm(r.active?'Bloquear acesso?':'Reativar e gerar nova chave?'))return;await adminCall('admin-active',{id,active:!r.active});if(!r.active)adminCode=(await adminCall('admin-rotate',{id})).code;}
 await adminRefresh();adminMessage='Alteração salva.';render();
 }catch(e){adminMessage=e.message;render();}}
async function openAccount(){ready=false;snapshot=accountSnapshot(session.user.id);s=snapshot?clean(snapshot.progress):base();activeRoute='';render();await syncCloud(true);if(ready&&session){if(session.kind==='key'&&!s.profile.name){s.profile.name=session.user.name.slice(0,30);persist();}location.hash='';render();if(!s.profile.name)profile(true);}else render();}
async function signOut(){if(syncing){toast('A sincronização está em andamento. Tente novamente.');return;}if(session&&snapshot?.dirty&&!(await syncCloud())){toast('Conecte-se para salvar seu progresso antes de sair.');return;}if(session){try{await logout(session);}catch{}removeAccountCache(session.user.id);}remember(null);session=null;snapshot=null;ready=false;s=base();dialog.close();location.hash='';render();}

function toast(text){const el=document.querySelector('#toast');el.textContent=text;el.classList.add('show');clearTimeout(notice);notice=setTimeout(()=>el.classList.remove('show'),3400);}
function go(hash){if(location.hash==='#'+hash){render();return;}location.hash=hash;}
function selectedRoute(){return location.hash.slice(1).split('/');}
function navMarkup(page){
 const xp=total(s);
 return `<aside id="site-menu" class="sidebar ${mobileOpen?'open':''}" aria-label="Menu principal">
 <a class="brand" href="#"><img src="./assets/icone-oficial-192-v13.png" alt="" width="42" height="42"><span>Empurrãozinho<small>MATEMÁTICA EM AVENTURA</small></span></a>
 <div class="side-label">EXPLORAR</div>
 <nav>${navItems.map(([path,icon,label])=>{
  const current=page===path||!path&&['capitulo','missao'].includes(page);
  return `<a href="#${path}" class="nav-item ${current?'active':''}" ${current?'aria-current="page"':''}>${I(icon,20)}<span>${label}</span></a>`;
 }).join('')}</nav>
 <div class="side-bottom"><div class="side-level"><span class="level-icon">${I('compass',22)}</span><div><small>SEU NÍVEL</small><strong>${level(xp)}</strong></div><span class="side-level-xp">${num(xp)} XP</span>${bar(xp,3400)}</div>
 ${button('config','Acessibilidade e ajustes','nav-item settings','sliders')}</div></aside>`;
}
function shell(content,page){
 const xp=total(s), b=badges(s).filter(x=>x[1]).length;
 return `${navMarkup(page)}${mobileOpen?button('menu','<span class="sr-only">Fechar menu</span>','menu-scrim','','tabindex="-1"'):''}<div class="shell"><header class="topbar"><div class="top-left">${button('menu','<span class="sr-only">Abrir menu</span>','icon-only menu-toggle','menu','aria-controls="site-menu" aria-expanded="'+mobileOpen+'"')}<span class="top-crumb">${I('compass',18)} <span>Minha aventura</span></span></div>
 <div class="top-right"><a href="#jornada" class="top-stat flame">${I('bolt',18)} <b>${num(xp)} XP</b></a><a href="#medalhas" class="top-stat medal-link" aria-label="${b} medalhas">${I('medal',19)} <b>${b}</b></a><span class="top-divider"></span>${profileButton()}</div></header><main id="main" tabindex="-1" class="content">${content}</main></div>`;
}
function chapterCard(ch){
 const a=sums(s,ch), words=ch.id==='16'?'Probabilidade e estatística':ch.id==='15'?'Volume, capacidade e massa':ch.id==='14'?'Medidas de superfície':'Comprimento e perímetro';
 return `<a class="region-card ${ch.color}" href="#capitulo/${ch.id}">
 <div class="region-art"><img src="./assets/${ch.id}.webp" alt="Ilha da região ${ch.title}"><span class="chapter-tag">CAPÍTULO ${ch.id}</span></div>
 <div class="region-body"><span class="region-icon">${I(ch.icon,19)}</span><h3>${ch.title}</h3><p>${words}</p>
 <div class="region-meta"><span>${I('flag',14)} ${ch.topics.length} missões</span><b>${a.topicXp} / ${ch.topics.length*100} XP</b></div>${bar(a.topicXp,ch.topics.length*100)}
 <div class="region-enter">Explorar região ${I('arrow',17)}</div></div></a>`;
}
function home(){
 const xp=total(s), won=badges(s).filter(x=>x[1]).length;
 return `<section class="hero"><div class="hero-art" aria-hidden="true"></div><div class="hero-stars" aria-hidden="true">✧<span>✦</span><i>·</i></div><div class="hero-copy">
 <span class="hero-label">${I('spark',15)} AVENTURA DE MATEMÁTICA · 6º ANO</span>
 <h1>Boas-vindas, ${E(studentName())}! 🎉</h1><p>${xp>0?'Que bom ter você de volta! Vamos conquistar novos desafios.':'Sua aventura começa aqui! Vamos aprender e conquistar novos desafios.'}</p>
 ${button('continue','Continuar estudando '+I('arrow',19),'button hero-button','play')}</div><span class="hero-caption">✦ Empurrão</span></section>
 <div class="home-stats">
 <a href="#jornada" class="mini-stat"><span class="mini-icon amber">${I('bolt',22)}</span><div><small>XP da jornada</small><b>${num(xp)} <span>/ 3.400 XP</span></b></div></a>
 <a href="#jornada" class="mini-stat"><span class="mini-icon grape">${I('compass',22)}</span><div><small>Nível atual</small><b>${level(xp)}</b></div></a>
 <a href="#jornada" class="mini-stat"><span class="mini-icon mint">${I('flag',22)}</span><div><small>Missões concluídas</small><b>${missionCount(s)} <span>/ 26</span></b></div></a>
 <a href="#medalhas" class="mini-stat"><span class="mini-icon rose">${I('medal',22)}</span><div><small>Medalhas conquistadas</small><b>${won} <span>/ 14</span></b></div></a></div>
 <section class="map-section">${heading('Mapa da Jornada','Escolha uma região e embarque na sua próxima missão.',`<span class="map-label">${I('map',17)} 4 regiões</span>`)}
 <div class="region-grid">${chapters.map(chapterCard).join('')}</div></section>
 <div class="home-footer"><span>Todo estudante é capaz de aprender. Às vezes, só precisa de um empurrãozinho.</span>${link('simulados','Simulados extras','text-link','target')}</div>`;
}
function metric(title,value,ico='chart'){
 return `<div class="mini-stat"><span class="mini-icon grape">${I(ico,21)}</span><div><small>${title}</small><b>${value}</b></div></div>`;
}
function chapterPage(ch,summary=false){
 const stats=sums(s,ch), latest=s.history[ch.id]?.at(-1), max=ch.topics.length*100;
 const mastered=ch.topics.filter(t=>(latestPercent(s,t.id)??-1)>=80).length, review=stats.done-mastered;
 const accuracy=stats.done?Math.round(ch.topics.reduce((n,t)=>n+(latestPercent(s,t.id)??0),0)/stats.done)+'%':'—';
 return `${back('','Mapa da Jornada')}<section class="chapter-hero ${ch.color}"><div><div class="eyebrow">CAPÍTULO ${ch.id}</div><h1>${ch.title}</h1><h2>${ch.name}</h2><p>${ch.desc}</p>${link('capitulo/'+ch.id+(summary?'':'/resumo'),summary?'Ver missões':'Resumo do capítulo','button secondary',summary?'map':'bookmark')}</div><img src="./assets/${ch.id}.webp" alt="Ilustração de ${ch.title}"></section>
 <div class="stats-grid">${metric('XP dos desafios',`${stats.topicXp} / ${max}`,'bolt')}${metric('Progresso das missões',Math.round(100*stats.done/ch.topics.length)+'%','flag')}${metric('Desempenho nos desafios',accuracy,'trend')}${metric('Melhor Grande Desafio',latest?`${best(s,ch.id)} / 200 XP`:'A fazer','trophy')}</div>
 ${summary?summaryView(ch.topics):`<section>${heading('Trilha de missões',streakString(ch)+' · '+mastered+' dominadas · '+review+' para revisar')}
 <div class="missions">${ch.topics.map((t,i)=>{
 const xp=best(s,t.id),done=Boolean(s.history[t.id]?.length), st=status(latestPercent(s,t.id)??0,done);
 return `<a class="mission-row" href="#${topicPath(t)}"><span class="mission-num">${String(i+1).padStart(2,'0')}</span><span class="mini-icon ${ch.color}">${I(t.icon,22)}</span><span class="mission-title"><b>${t.title}</b><small>${t.concepts.length} etapas</small></span>${tag(st[0]+' '+st[1],st[2])}<b class="mission-xp">${xp} XP</b>${I('chevron',19)}</a>`;
 }).join('')}</div></section>`}
 <section class="panel"><h2>Minijogo da região</h2><p>Explore, experimente e confira sua resposta sem alterar o XP.</p>${button('mini-game','Jogar agora','button secondary','spark',`data-key="${ch.id}"`)}</section><section class="final-banner"><span class="heading-symbol">${I('trophy',27)}</span><div><h2>Grande Desafio</h2><p>20 questões · até 200 XP · ${latest?'última nota '+(latest.hits/2).toLocaleString('pt-BR')+' / 10':'acesso livre'}</p></div>${link('atividade/'+ch.id,latest?'Ver avaliação':'Iniciar avaliação','button primary','arrow')}</section>`;
}
function summaryView(ts){
 return `<div class="summary-list">${ts.map(t=>`<details class="panel summary-block" ${ts.length===1?'open':''}><summary>${I(t.icon)} ${t.title}</summary><div class="summary-content">${t.concepts.map(c=>`<div><h3>${c.title}</h3><p>${E(teachingFor(c).explanation)}</p><p><b>Exemplo:</b> ${E(teachingFor(c).example)}</p>${visual(teachingVisualFor(c))}<p><b>Para lembrar:</b> ${E(c.summary)}</p></div>`).join('')}</div></details>`).join('')}</div>`;
}
function topicPage(t,c,tab){
 const ch=byChapter[t.chapterId], xp=best(s,t.id), done=t.concepts.filter(x=>s.learned[x.id]).length;
 const view={learn:()=>learnView(t,c),examples:()=>exampleView(t,c),practice:()=>practiceView(t,c),video:()=>videoView(t),summary:()=>summaryView([t]),challenge:()=>intro(t.id,true),performance:()=>topicPerformance(t)}[tab];
 const inside=['learn','examples','practice'].includes(tab);
 return `${back('capitulo/'+ch.id,ch.title)}${banner(t.icon,'MISSÃO · CAPÍTULO '+ch.id,t.title,`${done} de ${t.concepts.length} etapas estudadas · ${xp} / 100 XP`)}
 <nav class="tabs" aria-label="Áreas da missão">${tabList.map(([id,ic,label])=>link(topicPath(t,id,c),label,'tab '+(tab===id?'active':''),ic)).join('')}</nav>
 ${inside?`<div class="study-grid"><aside class="panel concept-menu"><h2>Etapas da missão</h2>${t.concepts.map((item,i)=>`<a class="${item.id===c.id?'active':''}" href="#${topicPath(t,tab,item)}"><span>${s.learned[item.id]?I('check',15):i+1}</span>${item.title}</a>`).join('')}</aside><div class="study-main">${view()}</div></div>`:view()}`;
}
function learnView(t,c){
 const next=t.concepts[t.concepts.indexOf(c)+1], teaching=teachingFor(c);
 return `<article class="panel lesson"><div class="eyebrow">APRENDENDO</div><div class="section-heading"><h2>${c.title}</h2>${button('speak', '<span class="sr-only">Ouvir explicação</span>','icon-only','volume','data-read="lesson-text" title="Ouvir explicação"')}</div>
 <div id="lesson-text" class="teaching-copy"><h3>Entenda a ideia</h3><p class="lesson-copy">${E(teaching.explanation)}</p><div class="teaching-example"><h3>Veja um exemplo</h3><p>${E(teaching.example)}</p>${visual(teachingVisualFor(c))}<h4>Fórmula ou regra</h4><p>${E(c.summary)}</p><details><summary>Ver outro exemplo resolvido passo a passo</summary><p>${E(c.examples[0].displayPrompt||c.examples[0].prompt)}</p>${visual(c.examples[0].visual)}<ol class="steps">${c.examples[0].steps.map(x=>`<li>${E(x)}</li>`).join('')}</ol></details></div><div class="formula"><strong>Como pensar</strong><p>${E(studyStrategy(c))}</p></div></div>${widget(t.visual)}<div class="formula"><strong>${I('bulb',18)} Guarde esta ideia</strong><p>${E(c.summary)}</p></div>
 <div class="lesson-actions">${next?link(topicPath(t,'learn',next),'Próximo conceito','button secondary','chevron'):link(topicPath(t,'summary',c),'Resumo da missão','button secondary','bookmark')}${button('learn-done','Vamos resolver juntos '+I('arrow',17),'button primary','',`data-topic="${t.id}" data-concept="${c.id}"`)}</div></article>${mascot('Experimente mexer na ilustração e contar com calma. Depois, vamos resolver um exemplo juntos.')}`;
}
function exampleView(t,c){
 const {ex=0,step=0,guideChoice=null,guideHelp}=s.resume||{},q=c.examples[ex], next=c.examples[ex+1];
 const exampleFeedback=guideHelp==='retry'?'Boa tentativa! '+(q.mistakes[guideChoice]||q.hint):guideHelp==='hint'?q.hint:'';
 return `<article class="panel lesson"><div class="eyebrow">EXEMPLO ${ex+1} DE 3 · ${q.difficulty.toUpperCase()}</div><h2>${c.title}</h2>
 <div class="dot-nav">${c.examples.map((item,i)=>button('example-index',`${s.guided[item.id]?I('check',15):i+1}`,'dot '+(i===ex?'current':''),'',`data-i="${i}" aria-label="Exemplo ${i+1}"`)).join('')}</div>
 <div class="section-heading"><p id="example-text" class="question-text">${E(q.displayPrompt||q.prompt)}</p>${button('speak','<span class="sr-only">Ouvir exemplo</span>','icon-only','volume','data-read="example-text"')}</div>${q.visual?visual(q.visual):''}
 ${step>=2&&q.visual?.kind==='geometry-v17'&&q.visual.parts.length>1?visual({...q.visual,reveal:true}):''}<ol class="steps">${q.steps.slice(0,step<2?1:q.steps.length).map(x=>`<li>${E(x)}</li>`).join('')}</ol>
 ${step===0?button('example-step','Agora é sua vez','button primary','arrow'):''}
 ${step===1?`<div class="guide-input"><strong>Qual resposta você espera encontrar?</strong>${choices(q,guideChoice,'example-pick')}${exampleFeedback?`<p class="inline-feedback" role="status">${exampleFeedback}</p>`:''}<div class="row wrap">${button('example-check','Conferir minha ideia','button primary','check',guideChoice===null?'disabled':'')}${button('example-help','Quero uma dica','button secondary','bulb')}</div></div>`:''}
 ${step===2?button('example-step','Concluir exemplo','button primary','check'):''}
 ${step===3?`<div class="lesson-actions">${next?button('example-index','Próximo exemplo','button primary','arrow',`data-i="${ex+1}"`):link(topicPath(t,'practice',c),'Hora de praticar','button primary','arrow')}</div>`:''}
 </article>`;
}
function displayOrder(q,record){return record&&!record.orderVersion?[0,1,2,3]:optionOrder(q.id,record?.id||'study');}
function choices(q,current,action='select',locked=false){
 return `<div class="answers" role="group" aria-label="Alternativas">${displayOrder(q,s.drafts[selectedRoute()[1]]).map((i,display)=>button(action,`<span class="letter">${'ABCD'[display]}</span><span>${E(q.options[i])}</span>`,'answer '+(current===i?'chosen ':'')+(locked&&i===q.correct?'correct ':locked&&i===current?'wrong':''),'',`data-i="${i}" aria-pressed="${current===i}" ${locked?'disabled':''}`)).join('')}</div>`;
}
function feedback(q,a,where){
 const right=a===q.correct, success=['Parabéns! Você conseguiu!','Excelente raciocínio!','Você está ficando fera!','Mais um desafio superado!','Seu esforço está dando resultado!','Você evoluiu mais um pouquinho!'];
 const fail=['Quase lá! Vamos entender juntos?','Errar também faz parte da aprendizagem!','Que tal um empurrãozinho?','Boa tentativa! Vamos descobrir outro caminho?'];
 const index=q.prompt.length;
 return `<div class="feedback ${right?'good':'try'}" role="status"><div class="feedback-body"><h3>${I(right?'check':'bulb',22)} ${E(studentName())}, ${right?success[index%success.length]:fail[index%fail.length]}${right&&where==='topic'?' · Resposta correta':''}</h3>${!right?`<div class="error-explanation"><strong>Vamos entender sua escolha</strong><p>${E(q.mistakes[a])}</p></div>`:''}<h4>Resolução passo a passo</h4>${q.visual?.kind==='geometry-v17'&&q.visual.parts.length>1?visual({...q.visual,reveal:true}):''}<ol class="steps">${q.steps.map(step=>`<li>${E(step)}</li>`).join('')}</ol>${!right?`<details><summary>Relembre o conceito com outro exemplo</summary><p>${E(teachingFor(byConcept[q.conceptId]).explanation)}</p><p>${E(teachingFor(byConcept[q.conceptId]).example)}</p>${visual(teachingVisualFor(byConcept[q.conceptId]))}</details>`:''}</div>${button('speak-feedback','<span class="sr-only">Ouvir correção</span>','icon-only','volume','title="Ouvir correção"')}</div>`;
}
function questionBlock(q,a,opts={}){
 return `<div class="section-heading question-heading"><h2 class="question-text" id="q-text" tabindex="-1">${E(q.displayPrompt||q.prompt)}</h2>${button('speak','<span class="sr-only">Ouvir enunciado</span>','icon-only','volume','data-read="q-text" title="Ouvir enunciado"')}</div>${q.visual?visual(q.visual):''}${choices(q,a,opts.action||'select',opts.locked)}`;
}
function practiceView(t,c){
 const i=s.resume?.pr||0,q=c.training[i], locked=checked?.qid===q.id;
 const nxt=t.concepts[t.concepts.indexOf(c)+1];
 return `<article class="panel lesson"><div class="section-heading"><div class="eyebrow">TREINO ${i+1} DE 3</div>${tag(q.difficulty)}</div>
 <div class="dot-nav">${c.training.map((item,j)=>button('practice-index',s.trained[item.id]?I('check',15):j+1,'dot '+(i===j?'current':''),'',`data-i="${j}" aria-label="Treino ${j+1}"`)).join('')}</div>
 ${questionBlock(q,selected,{locked})}
 ${hint?`<div class="formula" role="status">${I('bulb',17)} ${q.hint}</div>`:''}
 ${locked?feedback(q,checked.answer,'training'):''}
 <div class="lesson-actions">${locked?button('retry','Tentar novamente','button secondary','repeat'):button('hint','Pedir dica','button secondary','bulb')}
 ${locked?(i<2?button('practice-index','Próximo exercício','button primary','arrow',`data-i="${i+1}"`):nxt?link(topicPath(t,'learn',nxt),'Próximo conceito','button primary','arrow'):link(topicPath(t,'challenge',c),'Desafio de aprendizagem','button primary','trophy')):button('check-practice','Confirmar resposta','button primary','check',selected===null?'disabled':'')}</div>
 <details><summary>Consultar resumo do conceito</summary><p>${E(teachingFor(c).explanation)}</p><p><b>Exemplo:</b> ${E(teachingFor(c).example)}</p><p>${E(c.summary)}</p></details>${button('adaptive-start','Treino adaptativo · Modo Empurrãozinho','button secondary','heart',`data-concept="${c.id}"`)}</article>`;
}
function videoView(t){
 const ref=referenceFor(t.id);
 return `<article class="panel lesson external-video"><div class="eyebrow">APROFUNDANDO · VIDEOAULA</div><h2>${E(t.title)}</h2><p>Antes de assistir, conheça o que você vai aprender:</p><ul>${t.concepts.map(c=>`<li>${E(c.title)}</li>`).join('')}</ul><p>Pause quando precisar, anote um exemplo e depois pratique no aplicativo.</p>
 ${ref?`<h3>${E(ref[0])}</h3><p>${E(ref[2]||'Portal da Matemática OBMEP')} · requer internet</p>
 <div class="teaching-player"><iframe title="${E(ref[0])}" src="https://www.youtube-nocookie.com/embed/${ref[1]}?playsinline=1&amp;rel=0" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
 <p><small>Se o vídeo não carregar, você ainda pode estudar pela aba Aprendendo. O YouTube pode exibir anúncios e recomendações.</small></p>
 <div class="row wrap"><a class="button secondary" href="https://www.youtube.com/watch?v=${ref[1]}" target="_blank" rel="noopener noreferrer">${I('play',18)} Abrir no YouTube</a>${button('watched',s.watched[t.id]?'Assistida':'Marcar como assistida','button primary','check',`data-topic="${t.id}" ${s.watched[t.id]?'disabled':''}`)}</div>`:'<p>Ainda não há uma videoaula selecionada para esta missão.</p>'}<div class="lesson-actions">${link(topicPath(t,'practice'),'Agora vou praticar','button primary','pencil')}${link(topicPath(t,'learn'),'Rever explicação','button secondary','book')}</div>
 </article>`;
}
function intro(key,embedded=false){
 const t=byTopic[key], ch=byChapter[key], hist=s.history[key]||[], running=s.drafts[key], old=(t?t.challenges:ch.balancedFinals).every(bank=>hist.some(r=>r.ids[0]===bank[0].id));
 const title=t?'Desafio de aprendizagem':'Grande Desafio', max=t?100:200;
 return `${embedded?'':back('capitulo/'+key,ch.title)}${embedded?'':banner('trophy','AVALIAÇÃO · CAPÍTULO '+key,title,ch.title)}
 <div class="panel intro-card"><span class="heading-symbol">${I('trophy',30)}</span><h2>${title}</h2><p>${t?'Confirme uma resposta por vez. Após cada questão, você poderá entender a resolução.':'Avance, volte e marque questões para revisar. O gabarito aparece após a entrega.'}</p>
 <div class="row wrap">${tag((t?10:20)+' questões')}${tag('Até '+max+' XP')}${tag('Sem tempo obrigatório')}</div>
 ${old&&!running?'<p>Você já fez todas as versões inéditas. Esta nova tentativa será registrada como revisão.</p>':''}
 <div class="row wrap">${button('start-run',running?'Retomar atividade':hist.length?'Nova tentativa':'Começar '+(t?'desafio':'avaliação'),'button primary','play',`data-key="${key}"`)}
 ${hist.length?link('resultado/'+key+'/'+hist.at(-1).id,'Ver último resultado','button secondary','chart'):''}</div></div>${hist.length?historyView(hist,max):''}`;
}
function historyView(hist,max){
 return `<section class="panel history"><h2>Histórico de tentativas</h2>${hist.length?`<div class="history-bars">${hist.map((r,i)=>`<div><span>Tentativa ${i+1}${!r.validated&&r.type!=='sim'?' · Revisão':''}</span>${bar(r.xp,max)}<b>${r.type==='sim'?r.hits+'/'+r.ids.length:r.xp+' XP'}</b></div>`).join('')}</div><p><b>Primeira:</b> ${hist[0].xp} XP · <b>Mais recente:</b> ${hist.at(-1).xp} XP · <b>Evolução:</b> ${Math.max(0,...hist.filter(r=>r.validated).map(r=>r.xp))-hist[0].xp>=0?'+':''}${Math.max(0,...hist.filter(r=>r.validated).map(r=>r.xp))-hist[0].xp} XP sobre a primeira.</p>`:'<p>O histórico será preenchido após seu primeiro desafio.</p>'}</section>`;
}
function runPage(key){
 const d=s.drafts[key];
 if(d?.type==='topic'&&selected===null&&isAnswer(d.pending))selected=d.pending;
 if(!d)return key==='sim'?simView():intro(key,Boolean(byTopic[key]));
 const q=questions[d.ids[d.index]], topicMode=d.type==='topic', current=d.answers[d.index], locked=topicMode&&isAnswer(current), finalMode=!topicMode;
 const count=d.answers.filter(isAnswer).length, hits=d.ids.filter((id,i)=>questions[id].correct===d.answers[i]).length, marked=d.marked.includes(d.index);
 const title=topicMode?'Desafio de aprendizagem':d.type==='final'?'Grande Desafio':'Simulado';
 const subject=byTopic[key]||byChapter[key];
 return `${back(topicMode?topicPath(subject,'challenge'):d.type==='final'?'capitulo/'+key:'simulados','Salvar e sair')}
 ${banner('trophy',d.validated||d.type==='sim'?'ATIVIDADE':'TENTATIVA DE REVISÃO',title,subject?.title||'Prática extra')}
 <section class="panel run"><div class="section-heading"><div class="eyebrow">QUESTÃO ${d.index+1} DE ${d.ids.length}</div>${tag(q.difficulty)}</div>
 ${bar(count,d.ids.length)}<div class="run-meta"><span>${count} / ${d.ids.length} respondidas</span>${topicMode?`<span><b>${hits*10} XP</b> · ${count?Math.round(hits/count*100)+'% de acertos':'—'}</span>`:d.type==='final'?`<span class="row">${d.timer?`<time id="timer" data-start="${d.start}"></time>`:''}${button('timer',d.timer?'Ocultar cronômetro':'Mostrar cronômetro','button subtle compact','clock',`data-key="${key}"`)}</span>`:''}</div>
 ${finalMode?`<div class="dot-nav">${d.ids.map((_,i)=>button('run-index',i+1,'dot '+(i===d.index?'current ':'')+(isAnswer(d.answers[i])?'answered ':'')+(d.marked.includes(i)?'marked':''),'',`data-key="${key}" data-i="${i}" aria-label="Questão ${i+1}${d.marked.includes(i)?', marcada':''}"`)).join('')}</div>`:''}
 ${questionBlock(q,topicMode?(locked?current:selected):(isAnswer(current)?current:null),{locked,action:topicMode?'select':'run-choice'})}
 ${locked?feedback(q,current,d.validated?'topic':'review'):''}
 <div class="lesson-actions">
 ${finalMode?`<div class="row wrap">${button('run-index','Anterior','button secondary','back',`data-key="${key}" data-i="${d.index-1}" ${d.index===0?'disabled':''}`)}${button('mark',marked?'Desmarcar':'Marcar para revisão','button subtle','bookmark',`data-key="${key}" aria-pressed="${marked}"`)}</div>`:'<span></span>'}
 ${topicMode&&!locked?button('confirm-run','Confirmar resposta','button primary','check',`data-key="${key}" ${selected===null?'disabled':''}`):d.index<d.ids.length-1?button('run-index','Próxima questão','button primary','arrow',`data-key="${key}" data-i="${d.index+1}"`):button('finish-run',topicMode?'Ver resultado':'Entregar respostas','button primary','check',`data-key="${key}"`)}
 </div></section>`;
}
function breakdown(r,field,label){
 const groups=Object.entries(performance(r,field));
 return `<section class="panel breakdown"><h2>${label}</h2>${groups.map(([key,{n,hits}])=>{
  const c=byConcept[key],t=byTopic[key], pct=Math.round(hits/n*100);
  return `<div class="group-row"><div>${c?link(topicPath(byTopic[c.topicId],'learn',c),c.title,'text-link'):t?link(topicPath(t),t.title,'text-link'):key}<small>${hits} de ${n} ${n===1?'questão':'questões'}${c?' · '+(n<3?'Amostra inicial':pct>=80?'Domínio indicado':'Revisão indicada'):''}</small></div>${bar(hits,n)}<b>${pct}%</b></div>`;
 }).join('')||'<p>Os resultados aparecem após a atividade.</p>'}</section>`;
}
function resultPage(key,id){
 const r=(s.history[key]||[]).find(a=>a.id===id);
 if(!r)return bigEmpty('chart','Resultado indisponível','Conclua uma atividade para ver sua correção.',link('avaliacoes','Ver avaliações'));
 const pct=Math.round(r.hits/r.ids.length*100), t=byTopic[key], ch=byChapter[key], hist=s.history[key], wrong=r.ids.filter((qid,i)=>questions[qid].correct!==r.answers[i]);
 const st=status(pct), recommended=[...new Set(wrong.map(qid=>questions[qid].conceptId))].map(id=>byConcept[id]);
 return `${back(t?topicPath(t,'performance'):ch?'capitulo/'+key:'simulados','Voltar')}${banner('trophy','RESULTADO',r.type==='sim'?'Simulado concluído':r.type==='final'?'Grande Desafio concluído':'Desafio concluído',t?.title||ch?.title||'Prática extra')}
 <div class="stats-grid">${r.type==='sim'?'':metric(r.validated?'XP conquistado':'XP equivalente de revisão',`${r.xp} / ${r.ids.length*10}`,'bolt')}${metric('Acertos',r.hits+' / '+r.ids.length,'check')}${metric('Erros',wrong.length,'pencil')}${metric(r.type==='final'?'Nota': 'Desempenho',r.type==='final'?(r.hits/2).toLocaleString('pt-BR')+' / 10':pct+'%','chart')}</div>
 <div class="result-line">${tag(st[0]+' '+st[1],st[2])}${tag(pct+'% de acertos')}${r.validated||r.type==='sim'?'':tag('Revisão · sem alteração no XP do mapa')}</div>
 <section class="panel reward-panel"><h2>${pct>=80?'Parabéns':'Continue avançando'}, ${E(studentName())}! ${pct>=80?'🏆':'🌟'}</h2><p>${pct>=80?'Você brilhou nesta atividade!':'Cada tentativa faz você crescer.'} ${r.validated?'Seu resultado: '+r.xp+' XP.':'Veja o que aprendeu nesta tentativa.'}</p></section>
 ${mascot(pct>=80?'Seu esforço está aparecendo! Confira a correção e escolha a próxima missão.':'Vamos revisar os conceitos em que você encontrou dificuldades e tentar de novo quando quiser.',pct>=80?'happy':'thoughtful')}
 <div class="dashboard-grid">${breakdown(r,r.type==='topic'?'conceptId':'topicId',r.type==='topic'?'Por conceito':'Por tópico')}${breakdown(r,'difficulty','Por dificuldade')}</div>
 ${r.type!=='topic'?breakdown(r,'conceptId','Por conceito'):''}
 <section class="panel recommendations"><h2>Revisão recomendada</h2>${recommended.length?recommended.map(c=>link(topicPath(byTopic[c.topicId],'learn',c),c.title,'pill')).join(''):'<p>Você acertou todas as questões desta atividade.</p>'}</section>
 <section class="panel gabarito"><h2>Gabarito e resolução comentada</h2>${r.ids.map((qid,i)=>{
  const q=questions[qid], a=r.answers[i];
  return `<details><summary><span class="${a===q.correct?'green-text':'red-text'}">${a===q.correct?'✓':'↻'}</span> Questão ${i+1} · ${'ABCD'[displayOrder(q,r).indexOf(q.correct)]} · ${byConcept[q.conceptId].title}</summary><p>${E(q.displayPrompt||q.prompt)}</p>${visual(q.visual)}<p><b>Sua resposta:</b> ${q.options[a]}</p>${feedback(q,a,'review')}</details>`;
 }).join('')}</section>${r.type!=='sim'?historyView(hist,r.ids.length*10):''}
 ${link(t?topicPath(t,'challenge'):ch?'atividade/'+key:'simulados',t||ch?'Ver opções de nova tentativa':'Fazer outro simulado','button primary','repeat')}`;
}
function topicPerformance(t){
 const hist=s.history[t.id]||[],r=hist.at(-1), xp=best(s,t.id), st=status(latestPercent(s,t.id)??0,!!r),draft=s.drafts[t.id], draftCount=draft?.answers.filter(isAnswer).length||0;
 const learned=t.concepts.filter(c=>s.learned[c.id]).length, ex=t.concepts.flatMap(c=>c.examples),pr=t.concepts.flatMap(c=>c.training);
 return `<div class="stats-grid">${metric('Melhor XP validado',xp+' / 100','bolt')}${metric('Último desempenho',r?r.xp+'%':'—','chart')}${metric('Acertos / erros',r?r.hits+' / '+(10-r.hits):'—','check')}${metric('Questões respondidas',draft?draftCount+' / 10':r?'10 / 10':'0 / 10','pencil')}</div>
 <div class="result-line">${tag(st[0]+' '+st[1],st[2])}</div>
 <div class="panel breakdown"><h2>Progresso de estudo</h2>
 ${[['Conceitos estudados',learned,t.concepts.length],['Exemplos concluídos',ex.filter(q=>s.guided[q.id]).length,ex.length],['Treinos concluídos',pr.filter(q=>s.trained[q.id]).length,pr.length],['Videoaula assistida',+!!s.watched[t.id],1]].map(([name,n,max])=>`<div class="group-row"><span>${name}</span>${bar(n,max)}<b>${n} / ${max}</b></div>`).join('')}
 <div class="pills">${t.concepts.map(c=>link(topicPath(t,'learn',c),c.title,'pill')).join('')}</div></div>
 <div class="dashboard-grid">${breakdown(r,'conceptId','Por conceito')}${breakdown(r,'difficulty','Por dificuldade')}</div>
 ${historyView(hist,100)}${r?link('resultado/'+t.id+'/'+r.id,'Abrir última correção','button secondary','book'):''}`;
}
function journey(){
 const xp=total(s), finals=chapters.map(ch=>({ch,r:s.history[ch.id]?.at(-1)})), graded=finals.filter(f=>f.r), mean=graded.length?graded.reduce((n,f)=>n+f.r.hits/2,0)/graded.length:null;
 const latest=topics.map(t=>s.history[t.id]?.at(-1)).filter(Boolean), overview={ids:latest.flatMap(r=>r.ids),answers:latest.flatMap(r=>r.answers)}, ps=priorities(s);
 return `${banner('chart','SEU PAINEL','Minha Jornada','Veja seu progresso e descubra o que estudar a seguir.',button('report','Relatório / PDF','button secondary','download'))}`
 +`<div class="stats-grid">${metric('XP total',num(xp)+' / 3.400','bolt')}${metric('Nível atual',level(xp),'compass')}${metric('Conceitos estudados',completion(s)+'%','book')}${metric('Média das avaliações',mean===null?'—':mean.toLocaleString('pt-BR',{maximumFractionDigits:2})+' / 10','trophy')}</div>
 <section class="panel breakdown"><h2>Progresso por capítulo</h2>${chapters.map(ch=>{
  const a=sums(s,ch);
  return `<details class="journey-chapter"><summary>${I(ch.icon)} <b>${ch.title}</b> ${bar(a.topicXp+a.finalXp,a.maximum)} <span>${a.topicXp+a.finalXp} / ${a.maximum} XP</span></summary>
  <div class="progress-list">${ch.topics.map(t=>`<div>${link(topicPath(t,'performance'),t.title,'text-link')}${tag(status(latestPercent(s,t.id)??0,!!s.history[t.id]?.length)[1],status(latestPercent(s,t.id)??0,!!s.history[t.id]?.length)[2])}<b>${best(s,t.id)} XP</b></div>`).join('')}</div></details>`;
 }).join('')}</section>
 <div class="dashboard-grid">${breakdown(overview,'difficulty','Desempenho por dificuldade')}
 <section class="panel breakdown"><h2>Notas das avaliações</h2>${finals.map(({ch,r})=>`<div class="group-row note-row">${link('atividade/'+ch.id,ch.title,'text-link')}<b>${r?(r.hits/2).toLocaleString('pt-BR')+' / 10':'—'}</b></div>`).join('')}</section></div>
 ${overview.ids.length?`<details class="panel summary-block"><summary>${I('chart')} Desempenho por conceito</summary>${breakdown(overview,'conceptId','Última tentativa de cada missão')}</details>`:''}
 <div class="dashboard-grid"><section class="panel breakdown"><h2>Seu plano de estudo</h2><p>Comece pelos conceitos abaixo: leia a explicação, pratique e depois tente um novo desafio.</p><div class="pills">${ps.length?ps.slice(0,8).map(({concept:c})=>link(topicPath(byTopic[c.topicId],'learn',c),c.title,'pill')).join(''):'<p>As prioridades aparecem quando você registra dificuldades.</p>'}</div>${link('ajuda','Ver trilha de recuperação','text-link','arrow')}</section>
 <section class="panel breakdown"><h2>Medalhas</h2><p>${badges(s).filter(x=>x[1]).length} de 14 conquistadas.</p>${link('medalhas','Ver minhas medalhas','text-link','medal')}</section></div>
 <section class="panel breakdown"><h2>Histórico da jornada</h2>${Object.entries(s.history).filter(([key])=>key!=='sim').flatMap(([key,h])=>h.map(r=>({key,r}))).sort((a,b)=>b.r.date-a.r.date).map(({key,r})=>`<div class="history-item">${link('resultado/'+key+'/'+r.id,byTopic[key]?.title||byChapter[key]?.title,'text-link')}<span>${new Date(r.date).toLocaleDateString('pt-BR')} · ${r.xp} XP</span></div>`).join('')||'<p>Suas tentativas aparecerão aqui.</p>'}</section>`;
}
function assessments(){
 return `${banner('trophy','AVALIAÇÕES','Grandes Desafios','20 questões por região, com nota e correção após a entrega.',link('simulados','Simulados extras','button secondary','target'))}<div class="dashboard-grid">${chapters.map(ch=>{
  const h=s.history[ch.id]||[],latest=h.at(-1);
  return `<article class="panel assessment-card"><span class="mini-icon ${ch.color}">${I(ch.icon,22)}</span><div class="eyebrow">CAPÍTULO ${ch.id}</div><h2>${ch.title}</h2><p>${latest?`Última nota: ${(latest.hits/2).toLocaleString('pt-BR')} / 10 · Melhor XP: ${best(s,ch.id)} / 200`:'Até 200 XP · Ainda não iniciada'}</p>${link('atividade/'+ch.id,s.drafts[ch.id]?'Retomar avaliação':latest?'Ver avaliação':'Abrir Grande Desafio','button primary','arrow')}</article>`;
 }).join('')}</div>`;
}
const sourceLabel={training:'Treino',topic:'Desafio de aprendizagem',final:'Grande Desafio',sim:'Simulado'};
const filterSelect=(id,label,items)=>`<label>${label}<select data-filter="${id}"><option value="">Todos</option>${items.map(([v,l])=>`<option value="${v}" ${filters[id]===v?'selected':''}>${l}</option>`).join('')}</select></label>`;
function errorsView(){
 const data=s.errors.filter(e=>{
  const q=questions[e.qid],t=byTopic[q.topicId];
  return (!filters.chapter||t.chapterId===filters.chapter)&&(!filters.topic||q.topicId===filters.topic)&&(!filters.concept||q.conceptId===filters.concept)&&(!filters.difficulty||q.difficulty===filters.difficulty)&&(!filters.source||e.source===filters.source)&&(!filters.reviewed||String(e.reviewed)===filters.reviewed);
 }).reverse();
 const e=s.errors.find(e=>e.id===reviewId), q=e&&questions[e.qid];
 return `${banner('book','REVISÃO','Aprendendo com meus erros','Revisite suas respostas e experimente resolver de outro jeito.')}
 <div class="panel filter-grid">${filterSelect('chapter','Capítulo',chapters.map(c=>[c.id,c.title]))}${filterSelect('topic','Missão',topics.filter(t=>!filters.chapter||t.chapterId===filters.chapter).map(t=>[t.id,t.title]))}${filterSelect('concept','Conceito',concepts.filter(c=>(!filters.topic||c.topicId===filters.topic)&&(!filters.chapter||c.id.startsWith(filters.chapter))).map(c=>[c.id,c.title]))}${filterSelect('difficulty','Dificuldade',['Fácil','Intermediário','Difícil'].map(x=>[x,x]))}${filterSelect('source','Atividade',Object.entries(sourceLabel))}${filterSelect('reviewed','Revisão',[['true','Revisadas'],['false','Ainda não revisadas']])}</div>
 ${q?`<article class="panel lesson"><div class="section-heading"><h2>Nova tentativa de revisão</h2>${button('cancel-review','Fechar','button subtle','close')}</div>${questionBlock(q,selected,{locked:checked?.qid===q.id})}${checked?.qid===q.id?feedback(q,selected,'review'):''}${button('submit-review','Conferir resposta','button primary','check',`data-id="${E(e.id)}" ${selected===null||checked?.qid===q.id?'disabled':''}`)}</article>`:''}
 ${data.length?`<div class="summary-list">${data.map(e=>{
 const q=questions[e.qid];
 return `<div class="panel error-card"><div class="row wrap">${tag(sourceLabel[e.source])}${tag(q.difficulty)}${tag(e.solved?'Superada':e.reviewed?'Revisada':'A revisar',e.solved?'green':'neutral')}</div>
 <h3>${byConcept[q.conceptId].title}</h3><p>${E(q.displayPrompt||q.prompt)}</p>
 <div class="row wrap">${button('show-error','Ver resolução','button secondary','book',`data-id="${E(e.id)}"`)}${button('redo-error','Resolver novamente','button primary','repeat',`data-id="${E(e.id)}"`)}</div></div>`;
 }).join('')}</div>`:bigEmpty('book','Nenhuma questão para revisar','Quando houver respostas incorretas, você poderá retomá-las aqui.',link('','Explorar uma missão'))}`;
}
function helpView(){
 const evidence=reviewEvidence(s), p=evidence.filter(row=>!row.recovered), recovered=evidence.filter(row=>row.recovered);
 return `${banner('heart','APOIO PERSONALIZADO','Preciso de um Empurrãozinho','Uma trilha de revisão baseada no que você já tentou.')}
 ${mascot(p.length?'Vamos começar pelos conceitos em que os erros mais se repetiram. Escolha um passo e volte ao desafio quando se sentir pronto.':'Quando uma questão for difícil, eu guardo uma pista para a gente revisar juntos.','thoughtful')}
 ${p.length?p.map(({concept:c,count,n,hits})=>{
  const t=byTopic[c.topicId];
  return `<article class="panel error-card"><div class="eyebrow">REVISÃO · ${t.title.toUpperCase()}</div><h2>${c.title}</h2><p>${c.summary}</p><p>${count} ${count===1?'erro registrado':'erros registrados'} para revisar${n?' · '+hits+' de '+n+' acertos nas últimas tentativas avaliativas':''}</p>
  <div class="row wrap">${[['learn','Explicação','book'],['examples','Exemplos','spark'],['practice','Treino','pencil'],['video','Videoaula','play'],['challenge','Novo desafio','trophy']].map(([tab,label,ico])=>link(topicPath(t,tab,c),label,'button secondary',ico)).join('')}${button('filter-error','Questões de revisão','button subtle','repeat',`data-concept="${c.id}"`)}</div></article>`;
 }).join(''):bigEmpty('heart',s.errors.length?'Sua trilha está em dia':'Você está no começo da jornada',s.errors.length?'Continue estudando para descobrir o próximo passo.':'Explore uma missão. Assim que houver dificuldades registradas, sua trilha aparece aqui.',link('','Mapa da Jornada'))}
 ${recovered.length?`<section class="panel recommendations"><h2>Avanços em novos desafios</h2>${recovered.map(({concept:c,later,laterHits})=>`<div class="group-row"><span>${link(topicPath(byTopic[c.topicId],'learn',c),c.title,'text-link')}<small>${laterHits} de ${later} acertos em questões inéditas após a dificuldade</small></span>${bar(laterHits,later)}<b>${Math.round(100*laterHits/later)}%</b></div>`).join('')}</section>`:''}`;
}
function medalView(){
 const entries=badges(s);
 return `${banner('medal','CONQUISTAS','Minhas medalhas',`${E(studentName())}, você conquistou ${entries.filter(x=>x[1]).length} de ${entries.length} medalhas!`)}
 <div class="medal-grid">${entries.map(([name,got,ic])=>`<article class="panel medal-card ${got?'earned':''}"><span class="heading-symbol">${I(got?ic:'lock',30)}</span><h3>${name}</h3><small>${got?'Conquistada por '+E(studentName()):'A conquistar'}</small></article>`).join('')}</div>`;
}
function simBank(form){
 const data=new FormData(form), mode=data.get('mode');
 if(mode==='chapter')return byChapter[data.get('chapter')].topics.flatMap(t=>t.simulation);
 if(mode==='topic')return byTopic[data.get('topic')].simulation;
 const all=topics.flatMap(t=>t.simulation);
 if(mode!=='personal')return all;
 const conceptsToReview=new Set(priorities(s).map(row=>row.concept.id));
 return all.filter(q=>conceptsToReview.has(q.conceptId));
}
function updateSimulation(form){
 const mode=form.elements.namedItem('mode').value, sizes=form.elements.namedItem('length');
 form.querySelectorAll('[data-sim-field]').forEach(el=>{el.hidden=el.dataset.simField!==mode;});
 const count=simBank(form).length;
 const available=[...sizes.options].filter(o=>{
  o.disabled=Number(o.value)>count;
  return !o.disabled;
 });
 if(sizes.selectedOptions[0]?.disabled&&available.length)sizes.value=available.at(-1).value;
 form.querySelector('button[type="submit"]').disabled=!available.length;
 form.querySelector('output').textContent=count<10?'Faça mais atividades para reunir questões para este simulado.':count<40?`Este recorte tem ${count} questões disponíveis.`:'';
}
function simView(){
 const r=s.history.sim?.at(-1);
 return `${banner('target','PRÁTICA EXTRA','Simulados','Monte um treino com correção comentada. Os resultados do simulado ficam fora do XP do mapa.')}
 <form id="sim-form" class="panel lesson"><h2>Montar simulado</h2><div class="filter-grid">
 <label>Conteúdo<select name="mode"><option value="all">Geral</option><option value="chapter">Por capítulo</option><option value="topic">Por missão</option><option value="personal">Minhas dificuldades</option></select></label>
 <label data-sim-field="chapter" hidden>Capítulo<select name="chapter">${chapters.map(c=>`<option value="${c.id}">${c.title}</option>`).join('')}</select></label>
 <label data-sim-field="topic" hidden>Missão<select name="topic">${topics.map(t=>`<option value="${t.id}">${t.title}</option>`).join('')}</select></label>
 <label>Questões<select name="length"><option>10</option><option>20</option><option>40</option></select></label>
 </div><output class="sim-availability" aria-live="polite"></output><div class="row wrap"><button class="button primary" type="submit">${I('play',18)} Começar simulado</button>${s.drafts.sim?link('atividade/sim','Retomar simulado'):''}${r?link('resultado/sim/'+r.id,'Ver último resultado'):''}</div></form>`;
}
function openModal(title,content){
 dialog.innerHTML=`<div class="dialog-head"><h2 id="modal-title">${title}</h2>${button('close-dialog','<span class="sr-only">Fechar</span>','icon-only','close')}</div>${content}`;
 if(!dialog.open)dialog.showModal();
}
function profile(onboard=false){
 openModal(onboard?'Sua aventura começa aqui':'Meu perfil',`<form id="profile-form">
 <p>${onboard?'Escolha como quer ser chamado e o avatar que vai com você.':'Escolha um nome e um avatar para a sua jornada.'}</p>
 <label>Nome ou apelido <input name="name" maxlength="30" required autocomplete="nickname" placeholder="Como podemos chamar você?" value="${E(s.profile.name)}"></label>
 <fieldset><legend>Seu avatar</legend><div class="avatars">${avatars.map((a,i)=>`<label><input type="radio" name="avatar" value="${i}" aria-label="Avatar ${i+1}" ${i===s.profile.avatar?'checked':''}><span aria-hidden="true">${a}</span></label>`).join('')}</div></fieldset>
 <button class="button primary" type="submit">${I('check',18)} ${onboard?'Entrar na aventura':'Salvar perfil'}</button></form>${onboard?'':`<div class="account-tools"><p>${E(session?.user.name||session?.user.email||'')} · <span id="account-sync">${E(syncStatus)}</span></p>${button('cloud-sync','Sincronizar agora','button secondary')}${button('auth-signout','Sair da conta','button secondary')}</div>`}`);
}
const games={
 '13':{kind:'ruler',goal:'Ajuste a régua para representar 70 mm.',test:lab=>+lab.querySelector('input').value===7,hint:'10 mm correspondem a 1 cm.'},
 '14':{kind:'grid',goal:'Pinte uma área de 12 unidades quadradas.',test:lab=>lab.querySelectorAll('[aria-pressed="true"]').length===12,hint:'Cada quadradinho vale uma unidade quadrada.'},
 '15':{kind:'cube',goal:'Monte um sólido com 48 cubinhos, usando camadas de 16.',test:lab=>+lab.dataset.count===3,hint:'48 ÷ 16 = 3 camadas.'},
 '16':{kind:'dice',goal:'Lance a moeda 10 vezes e observe quantas caras e coroas aparecem.',test:lab=>[...(lab.dataCounts||[])].filter(([k])=>k.startsWith('coin ')).reduce((n,[,v])=>n+v,0)===10,hint:'Some as frequências de cara e coroa; a quantidade de cada uma pode variar.'}
};
function adaptiveView(){
 const c=byConcept[adaptive.conceptId],t=byTopic[c.topicId],q=adaptive.q;
 if(!q){openModal('Treino adaptativo',`<h3>Você avançou, ${E(studentName())}!</h3><p>Acertou ${adaptive.hits} de ${adaptive.used.length} questões nesta sessão.</p><p>${adaptive.used.length&&adaptive.hits/adaptive.used.length>=.8?'Ótimo resultado! Experimente o desafio da missão.':'Continue no seu ritmo. Revise o exemplo e tente novamente quando estiver pronto.'}</p>${link(topicPath(t,'learn',c),'Rever explicação','button secondary')}${button('close-dialog','Concluir','button primary','check')}`);return;}
 openModal('Modo Empurrãozinho',`<p>${E(c.title)} · ${E(q.difficulty)} · treino sem XP</p><p><b>Questão ${adaptive.used.length+1}</b> · ${adaptive.hits} acertos · ${adaptive.streak} consecutivos</p><small>Com dois acertos seguidos, você pode avançar de nível. Se errar, recebe ajuda e pratica novamente.</small>${adaptive.checked===null?'':`<p>${E(c.summary)}</p>`}${questionBlock(q,adaptive.selected,{action:'adaptive-pick',locked:adaptive.checked!==null})}${adaptive.checked!==null?feedback(q,adaptive.checked,'training'):`<details><summary>Preciso de uma dica</summary><p>${E(q.hint)}</p></details>`}<div class="row wrap">${adaptive.checked===null?button('adaptive-check','Conferir','button primary','check',adaptive.selected===null?'disabled':''):button('adaptive-next','Próxima questão','button primary','arrow')}</div>`);
}
function printReport(){
 const rows=chapters.map(ch=>`<h2>${E(ch.title)}</h2><table><thead><tr><th>Missão</th><th>Estudo</th><th>Último resultado</th><th>Melhor XP</th></tr></thead><tbody>${ch.topics.map(t=>`<tr><td>${E(t.title)}</td><td>${t.concepts.filter(c=>s.learned[c.id]).length}/${t.concepts.length}</td><td>${latestPercent(s,t.id)===null?'Não avaliado':latestPercent(s,t.id)+'%'}</td><td>${best(s,t.id)} / 100</td></tr>`).join('')}</tbody></table><p>Última avaliação: ${latestPercent(s,ch.id)===null?'Não avaliado':latestPercent(s,ch.id)+'%'} · Melhor XP: ${best(s,ch.id)} / 200</p>`).join('');
 const report=document.createElement('section');report.id='print-report';report.innerHTML=`<h1>Empurrãozinho — Relatório de aprendizagem</h1><p>Estudante: ${E(s.profile.name||'Explorador')} · ${new Date().toLocaleDateString('pt-BR')}</p><p>XP acumulado: ${total(s)} / 3400 · Conceitos estudados: ${completion(s)}%</p>${rows}<h2>Prioridades de revisão</h2><p>${priorities(s).slice(0,8).map(row=>E(row.concept.title)).join('; ')||'Sem prioridades registradas.'}</p>`;
 document.getElementById('print-report')?.remove();document.body.append(report);window.print();
}
function settings(){
 const pref=(key,title)=>`<label class="check-pref"><input type="checkbox" name="${key}" ${s.prefs[key]?'checked':''}> ${title}</label>`;
 openModal('Acessibilidade e ajustes',`<form id="prefs-form"><label>Tamanho do texto<select name="font">${['Padrão','Grande','Maior'].map((l,i)=>`<option value="${i}" ${s.prefs.font===i?'selected':''}>${l}</option>`).join('')}</select></label>
 ${pref('simple','Leitura simplificada')}${pref('reduce','Reduzir animações')}${pref('sound','Sons de conquista')}</form>
 <div class="setting-tools">${button('install','Instalar aplicativo','button secondary','download')}${button('export','Exportar progresso','button secondary','download')}${button('import','Importar progresso','button secondary','bookmark')}${button('legacy-import','Migrar progresso antigo','button secondary','bookmark')}
 <input id="import-file" type="file" accept="application/json,.json" hidden></div>`);
}
function speak(text){
 if(!('speechSynthesis' in window)){toast('A leitura em voz alta não está disponível neste navegador.');return;}
 speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(text.replaceAll('×',' vezes ').replaceAll('÷',' dividido por '));utterance.lang='pt-BR';
 utterance.voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==='pt-br')||null;
 utterance.rate=.87;utterance.onerror=event=>{if(!['interrupted','canceled'].includes(event.error))toast('Não foi possível iniciar a leitura em voz alta.');};
 speechSynthesis.speak(utterance);
}
function sound(){
 if(!s.prefs.sound)return;
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
 const ctx=new Audio();
 for(const [i,note] of [523,659,784].entries()){
  const oscillator=ctx.createOscillator(), gain=ctx.createGain();
  oscillator.frequency.value=note;gain.gain.value=.07;oscillator.connect(gain);gain.connect(ctx.destination);
  oscillator.start(ctx.currentTime+i*.09);oscillator.stop(ctx.currentTime+i*.09+.15);
 }
 setTimeout(()=>ctx.close(),500);
}
function showVideo(t){go(topicPath(t,'video'));}
function saveAnswerState(){
 if(s.resume?.tab!=='practice')return;
 s.resume.selected=selected;
 s.resume.checked=checked?.answer??null;
 s.resume.hint=hint;
}
function defaultResume(t,c,tab){
 return {topicId:t.id,conceptId:c.id,tab,ex:0,pr:0,step:0,selected:null,checked:null,hint:false,guideChoice:null,guideHelp:null};
}
function render(){
 if(adminSession){adminScreen();return;}if(!session||!ready){authScreen();return;}
 const hash=location.hash;
 let [page,key,sub,fourth]=selectedRoute();
 const changed=activeRoute!==hash;
 const rootFocus=document.activeElement?.closest?.('button[data-action]'), focus=[rootFocus?.dataset.action,rootFocus?.dataset.i];
 if(changed){
  activeRoute=hash;selected=null;checked=null;hint=false;mobileOpen=false;
 }
 let content;
 if(page==='capitulo'&&Object.hasOwn(byChapter,key))content=chapterPage(byChapter[key],sub==='resumo');
 else if(page==='missao'&&Object.hasOwn(byTopic,key)){
  const t=byTopic[key], c=t.concepts.find(c=>c.id===fourth)||t.concepts[0], tab=tabList.some(([name])=>name===sub)?sub:'learn';
  const prev=s.resume;
  if(prev?.conceptId!==c.id||prev.tab!==tab){
   s.resume={...defaultResume(t,c,tab),...s.study[c.id],tab};
   persist();
  }
  if(changed&&tab==='practice'){
   selected=s.resume.selected;
   hint=s.resume.hint;
   if(isAnswer(s.resume.checked))checked={qid:c.training[s.resume.pr].id,answer:s.resume.checked};
  }
  if(s.lastRun){s.lastRun=null;persist();}
  content=topicPage(t,c,tab);
 }
 else if(page==='jornada')content=journey();
 else if(page==='avaliacoes')content=assessments();
 else if(page==='erros')content=errorsView();
 else if(page==='ajuda')content=helpView();
 else if(page==='medalhas')content=medalView();
 else if(page==='simulados')content=simView();
 else if(page==='atividade'&&(key==='sim'||Object.hasOwn(byTopic,key)||Object.hasOwn(byChapter,key))){
  if(s.drafts[key]&&s.lastRun!==key){s.lastRun=key;persist();}
  content=runPage(key);
 }
 else if(page==='resultado'&&(key==='sim'||Object.hasOwn(byTopic,key)||Object.hasOwn(byChapter,key)))content=resultPage(key,sub);
 else {page='';content=home();}
 document.documentElement.dataset.font=String(s.prefs.font);
 document.body.classList.toggle('simple',s.prefs.simple);
 document.body.classList.toggle('reduce',s.prefs.reduce);
 root.innerHTML=shell(content,page);
 if(changed){window.scrollTo(0,0);if(page)document.querySelector('#main').focus({preventScroll:true});}
 else if(focus[0])Array.from(root.querySelectorAll('button[data-action]')).find(b=>b.dataset.action===focus[0]&&b.dataset.i===focus[1]&&!b.disabled)?.focus({preventScroll:true});
 tick();
}
function tick(){
 const t=document.querySelector('#timer');if(!t)return;
 const sec=Math.max(0,Math.floor((Date.now()-Number(t.dataset.start))/1000));
 t.textContent=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;
}
function resumeStudy(){
 if(!s.profile.name){profile(true);return;}
 if(s.lastRun&&s.drafts[s.lastRun]){go('atividade/'+s.lastRun);return;}
 const r=s.resume,t=byTopic[r?.topicId]||topics[0],c=byConcept[r?.conceptId]||t.concepts[0];
 if(s.drafts[t.id]&&r?.tab==='challenge'){go('atividade/'+t.id);return;}
 go(topicPath(t,r?.tab||'learn',c));
}
function deliverRun(key){
 const oldXP=total(s), oldLevel=level(oldXP), oldBadges=new Set(badges(s).filter(x=>x[1]).map(x=>x[0]));
 const r=finish(s,key);
 if(!r)return;
 persist();
 const gained=total(s)-oldXP, newMedals=badges(s).filter(x=>x[1]&&!oldBadges.has(x[0])).map(x=>x[0]);
 if(newMedals.length)toast('Parabéns, '+studentName()+'! Nova medalha: '+newMedals.join(', '));else if(level(total(s))!==oldLevel)toast(studentName()+', você subiu de nível! '+level(total(s)));else if(gained>0)toast('Muito bem, '+studentName()+'! +'+gained+' XP!');
 if(r.hits/r.ids.length>=.8)sound();
 if(r.hits/r.ids.length>=.8&&!s.prefs.reduce){
  const sparks=document.createElement('div');sparks.setAttribute('aria-hidden','true');sparks.className='confetti';
  sparks.innerHTML=Array.from({length:28},(_,i)=>`<i style="--i:${i};--x:${(i*47)%101}%"></i>`).join('');
  document.body.append(sparks);setTimeout(()=>sparks.remove(),1600);
 }
 go('resultado/'+key+'/'+r.id);
}
document.addEventListener('click', async event=>{
 const labButton=event.target.closest('[data-lab-action]');
 if(labButton){labAction(labButton);return;}
 const b=event.target.closest('[data-action]');if(!b)return;
 const {action,key,i,topic,concept,id,read}=b.dataset, index=Number(i);
 const route=selectedRoute(), d=s.drafts[key||route[1]];
 const c=byConcept[s.resume?.conceptId], t=byTopic[s.resume?.topicId];
 switch(action){
 case 'auth-key': authMode='key';authMessage='';render();break;
 case 'auth-admin': authMode='admin';authMessage='';render();break;
 case 'auth-legacy': authMode='legacy';authMessage='';render();break;
 case 'admin-exit': case 'admin-copy': case 'admin-hide': case 'admin-edit': case 'admin-rotate': case 'admin-toggle': await adminAction(action,id);break;
 case 'auth-retry': if(session)await openAccount();break;
 case 'auth-signout': await signOut();break;
 case 'cloud-sync': {const ok=await syncCloud();dialog.close();render();toast(ok?'Progresso sincronizado.':'Não foi possível sincronizar agora.');break;}
 case 'menu': {
  mobileOpen=!mobileOpen;render();
  const control=mobileOpen?(root.querySelector('.sidebar .nav-item.active')||root.querySelector('.sidebar nav a')):root.querySelector('.menu-toggle');
  control?.focus({preventScroll:true});break;
 }
 case 'report': printReport();break;
 case 'mini-game': {const g=games[key];openModal('Minijogo',`<p>${g.goal}</p>${widget(g.kind)}<p id="game-feedback" role="status"></p>${button('mini-check','Conferir objetivo','button primary','check',`data-key="${key}"`)}`);break;}
 case 'mini-check': {const g=games[key],ok=g.test(dialog.querySelector('.lab'));dialog.querySelector('#game-feedback').textContent=ok?'Parabéns, '+studentName()+'! Objetivo alcançado!':'Tente novamente. '+g.hint;if(ok)sound();break;}
 case 'adaptive-start': {
  const cc=byConcept[concept],tt=byTopic[cc.topicId];
  adaptive={conceptId:concept,level:0,used:[],hits:0,streak:0,selected:null,checked:null,q:adaptiveQuestion(tt,cc,0)};adaptiveView();break;
 }
 case 'adaptive-pick': adaptive.selected=index;adaptiveView();break;
 case 'adaptive-check': {
  if(!adaptive||!isAnswer(adaptive.selected)||adaptive.checked!==null)break;
  adaptive.checked=adaptive.selected;const correct=adaptive.checked===adaptive.q.correct;
  if(!correct){logError(s,adaptive.q.id,adaptive.checked,'training');adaptive.streak=0;}else{adaptive.hits++;adaptive.streak++;s.trained[adaptive.q.id]=true;sound();}
  const previous=adaptive.level;adaptive.level=adaptiveLevel(previous,correct,adaptive.streak);if(adaptive.level!==previous)adaptive.streak=0;persist();adaptiveView();break;
 }
 case 'adaptive-next': {
  const cc=byConcept[adaptive.conceptId];adaptive.used.push(adaptive.q.id);adaptive.q=adaptiveQuestion(byTopic[cc.topicId],cc,adaptive.level,adaptive.used);adaptive.selected=null;adaptive.checked=null;adaptiveView();break;
 }
 case 'continue': resumeStudy();break;
 case 'perfil': profile();break;
 case 'config': settings();break;
 case 'close-dialog': dialog.close();break;
 case 'speak': speak((b.closest('dialog')?.querySelector('#'+read)||document.getElementById(read))?.textContent||'');break;
 case 'speak-feedback': speak(b.closest('.feedback').querySelector('.feedback-body').textContent);break;
 case 'learn-done':
  s.learned[concept]=true;persist();go(topicPath(byTopic[topic],'examples',byConcept[concept]));break;
 case 'example-index':
  s.resume.ex=index;s.resume.step=s.guided[c.examples[index].id]?3:0;s.resume.guideChoice=null;s.resume.guideHelp=null;persist();render();break;
 case 'example-step':
  s.resume.step=Math.min(3,s.resume.step+1);
  if(s.resume.step===3){s.guided[c.examples[s.resume.ex].id]=true;s.learned[c.id]=true;sound();}
  persist();render();break;
 case 'example-pick': s.resume.guideChoice=index;s.resume.guideHelp=null;persist();render();break;
 case 'example-check': {
  const q=c.examples[s.resume.ex];
  const correct=s.resume.guideChoice===q.correct;
  if(correct)s.resume.step=2;
  else s.resume.guideHelp='retry';
  persist();render();
  if(correct&&event.detail===0)root.querySelector('[data-action="example-step"]')?.focus();
  break;
 }
 case 'example-help': s.resume.guideHelp='hint';persist();render();break;
 case 'practice-index':
  s.resume.pr=index;checked=null;selected=null;hint=false;saveAnswerState();persist();render();break;
 case 'select':
  selected=index;
  if(route[0]==='missao'&&route[2]==='practice'){saveAnswerState();persist();}
  if(route[0]==='atividade'&&d?.type==='topic'){d.pending=index;persist();}
  render();break;
 case 'hint': hint=!hint;saveAnswerState();persist();render();break;
 case 'retry': checked=null;selected=null;hint=false;saveAnswerState();persist();render();break;
 case 'check-practice': {
  const q=c.training[s.resume.pr];
  if(selected===null)break;
  checked={qid:q.id,answer:selected};
  if(selected===q.correct){s.trained[q.id]=true;sound();}
  else logError(s,q.id,selected,'training');
  saveAnswerState();persist();render();
  if(event.detail===0)root.querySelector('.lesson-actions .primary')?.focus();
  break;
 }
 case 'watch': showVideo(byTopic[topic]);break;
 case 'watched': s.watched[topic]=true;persist();if(dialog.open)dialog.close();render();toast('Videoaula marcada como assistida.');break;
 case 'offline-video':
  try{
   const cache=await caches.open('empurr-video');
   await cache.addAll(['mp4','webp','vtt'].map(ext=>'./videos/'+topic+'.'+ext));
   toast('Videoaula disponível neste aparelho.');
  }catch{toast('Não foi possível salvar. Confira sua conexão ou o espaço no aparelho.');}break;
 case 'start-run':
  getDraft(s,key);persist();go('atividade/'+key);break;
 case 'run-choice': d.answers[d.index]=index;persist();render();break;
 case 'confirm-run':
  if(isAnswer(selected)&&!isAnswer(d.answers[d.index])){
   d.answers[d.index]=selected;delete d.pending;if(questions[d.ids[d.index]].correct===selected)sound();
   persist();render();
   if(event.detail===0)root.querySelector('.run .lesson-actions .primary')?.focus();
  }break;
 case 'run-index':
  d.index=index;selected=null;delete d.pending;persist();render();
  root.querySelector('.run')?.scrollIntoView({block:'start'});
  if(event.detail===0)document.querySelector('#q-text')?.focus({preventScroll:true});
  break;
 case 'mark': d.marked=d.marked.includes(d.index)?d.marked.filter(n=>n!==d.index):[...d.marked,d.index];persist();render();break;
 case 'timer': d.timer=!d.timer;persist();render();break;
 case 'finish-run':
  if(d.answers.filter(isAnswer).length!==d.ids.length){
   const missing=d.ids.findIndex((_,i)=>!isAnswer(d.answers[i]));
   toast('Responda todas as questões antes de entregar.');d.index=missing;persist();render();
  }else if(d.type==='topic'){deliverRun(key);}
  else openModal('Entregar suas respostas?',`<p>Você respondeu todas as ${d.ids.length} questões${d.marked.length?` e deixou ${d.marked.length} marcada(s) para revisão`:''}.</p><div class="row wrap">${button('close-dialog','Voltar para revisar','button secondary')}${button('deliver','Entregar atividade','button primary','check',`data-key="${key}"`)}</div>`);
  break;
 case 'deliver': dialog.close();deliverRun(key);break;
 case 'show-error': {
  const e=s.errors.find(x=>x.id===id),q=questions[e.qid];e.reviewed=true;persist();render();
  openModal('Resolução comentada',`<p>${E(q.displayPrompt||q.prompt)}</p>${visual(q.visual)}${feedback(q,e.answer,'review')}`);break;
 }
 case 'redo-error': reviewId=id;checked=null;selected=null;render();document.querySelector('.lesson')?.scrollIntoView({block:'start'});break;
 case 'submit-review': {
  const e=s.errors.find(x=>x.id===id),q=questions[e.qid];
  e.reviewed=true;e.solved=e.solved||selected===q.correct;checked={qid:q.id,answer:selected};persist();render();break;
 }
 case 'cancel-review': reviewId='';checked=null;selected=null;render();break;
 case 'filter-error': filters.chapter='';filters.topic='';filters.concept=concept;filters.reviewed='';filters.source='';filters.difficulty='';go('erros');break;
 case 'install':
  if(pendingInstall){await pendingInstall.prompt();pendingInstall=null;}
  else openModal('Instalar Empurrãozinho','<p>No iPhone, abra no Safari e use Compartilhar → Adicionar à Tela de Início. No Android ou computador, abra o menu do navegador e escolha a opção de instalar ou adicionar à tela inicial.</p>');
  break;
 case 'export': {
  const url=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='empurraozinho-progresso.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);break;
 }
 case 'import': dialog.querySelector('#import-file').click();break;
 case 'legacy-import': {const legacy=load();if(!legacy.profile.name&&!Object.keys(legacy.history).length&&!Object.keys(legacy.learned).length){toast('Nenhum progresso antigo neste aparelho.');break;}openModal('Migrar progresso antigo?',`<p>Importe somente se os estudos anteriores de ${E(legacy.profile.name||'Explorador')} pertencem a você.</p>${button('legacy-confirm','Sim, são meus estudos','button primary')}`);break;}
 case 'legacy-confirm': s=mergeProgress(s,load(),false);persist();dialog.close();render();toast('Progresso antigo incorporado à conta.');break;
 case 'reset':
  openModal('Reiniciar estudos?',`<p>Isso apaga o perfil e o progresso salvos neste aparelho. Você pode exportar uma cópia antes.</p><div class="row wrap">${button('config','Cancelar','button secondary')}${button('reset-confirm','Apagar meu progresso','button danger')}</div>`);break;
 case 'reset-confirm':
  s=base();persist();dialog.close();go('');toast('Estudos reiniciados.');break;
 }
});
document.addEventListener('input',e=>{if(e.target.matches('[data-lab-range]'))labRange(e.target);});
let imported;
document.addEventListener('change',async e=>{
 const input=e.target, group=input.dataset.filter;
 if(group){
  filters[group]=input.value;
  if(group==='chapter'){filters.topic='';filters.concept='';}
  if(group==='topic')filters.concept='';
  render();root.querySelector(`[data-filter="${group}"]`)?.focus();return;
 }
 if(input.closest('#prefs-form')){
  s.prefs[input.name]=input.name==='font'?Number(input.value):input.checked;persist();render();return;
 }
 if(input.id==='import-file'&&input.files.length){
  try{
   imported=clean(JSON.parse(await input.files[0].text()));
   openModal('Importar progresso?',`<p>O arquivo de ${E(imported.profile.name||'Explorador')} substituirá o progresso salvo neste aparelho.</p><div class="row wrap">${button('config','Cancelar','button secondary')}${button('apply-import','Importar arquivo','button primary','check')}</div>`);
  }catch{toast('O arquivo não contém um progresso compatível.');}
 }
 if(input.form?.id==='sim-form'&&['mode','chapter','topic'].includes(input.name))updateSimulation(input.form);
});
dialog.addEventListener('click',e=>{
 if(e.target.closest('[data-action="apply-import"]')&&imported){s=imported;imported=null;persist();dialog.close();go('');toast('Progresso importado.');}
});
document.addEventListener('submit',async e=>{
 const form=e.target;
 if(form.id==='auth-form'){e.preventDefault();if(authBusy)return;const data=new FormData(form);authBusy=true;form.querySelector('button[type=submit]').disabled=true;try{
  if(authMode==='admin'){const candidate=await authenticate(data.get('email').trim(),data.get('password'));adminSession=candidate;try{await adminRefresh();}catch(e){adminSession=null;throw e;}authMessage='';}
  else{session=authMode==='key'?await authenticateKey(data.get('code')):await authenticate(data.get('email').trim(),data.get('password'));if(!session)throw Error('Acesso inválido.');remember(session);authBusy=false;await openAccount();return;}
 }catch(err){authMessage=err.status===429?'Muitas tentativas. Tente mais tarde.':err.status===403?'Acesso administrativo não autorizado.':err.status===401||err.status===400?'Confira sua chave ou credenciais.':'Não foi possível conectar. Verifique sua internet.';}finally{authBusy=false;render();}return;}
 if(form.id==='admin-form'){e.preventDefault();const d=new FormData(form);form.querySelector('button').disabled=true;try{const r=await adminCall('admin-create',{name:d.get('name'),class_name:d.get('class_name')});adminCode=r.code;await adminRefresh();adminMessage='Estudante cadastrado.';}catch(err){adminMessage=err.message;}render();return;}
 if(form.id==='admin-import'){e.preventDefault();const d=new FormData(form),rows=String(d.get('rows')||'').trim().split(/\r?\n/).filter(Boolean).map(line=>line.split('\t').map(v=>v.trim()));if(!rows.length||rows.length>100||rows.some(r=>!r[0]||r[0].length>120||(r[1]||'').length>60||r.length>2)){adminMessage='Confira os dados. Importe até 100 linhas, sem cabeçalho.';render();return;}if(!confirm('Cadastrar '+rows.length+' estudantes?'))return;form.querySelector('button').disabled=true;const keys=[];try{for(const [name,class_name=''] of rows){const r=await adminCall('admin-create',{name,class_name});keys.push(name+' · '+class_name+' · '+r.code);}adminMessage='Importação concluída: '+keys.length+' estudantes.';}catch(err){adminMessage='Importação parcial: '+keys.length+' cadastrados. '+err.message;}finally{adminCode=keys.join('\n');try{await adminRefresh();}catch{}render();}return;}
 if(form.id==='admin-filter'){e.preventDefault();adminFilter=String(new FormData(form).get('filter'));render();return;}
 if(form.id==='profile-form'){
  e.preventDefault();const data=new FormData(form), name=data.get('name').trim();
  if(!name){toast('Digite um nome ou apelido.');return;}
  const onboard=!s.profile.name;
  s.profile={name,avatar:Number(data.get('avatar'))};persist();dialog.close();
  if(onboard)resumeStudy();else render();
 }
 if(form.id==='sim-form'){
  e.preventDefault();
  const n=Number(new FormData(form).get('length')), bank=simBank(form);
  if(bank.length<n){toast(`Há ${bank.length} questões disponíveis. Escolha um simulado menor.`);return;}
  const begin=()=>{
   const pool=[...bank];
   for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
   s.drafts.sim={id:makeId(),type:'sim',ids:pool.slice(0,n).map(q=>q.id),index:0,answers:[],marked:[],start:Date.now(),timer:false,orderVersion:1,validated:false};
   persist();go('atividade/sim');
  };
  if(s.drafts.sim)openModal('Começar outro simulado?',`<p>As respostas do simulado em andamento serão descartadas.</p><div class="row wrap">${button('close-dialog','Cancelar','button secondary')}<button class="button primary" id="new-sim">Começar outro</button></div>`);
  if(s.drafts.sim)dialog.querySelector('#new-sim').addEventListener('click',()=>{dialog.close();begin();},{once:true});
  else begin();
 }
});
dialog.addEventListener('close',()=>{dialog.querySelector('video')?.pause();if('speechSynthesis' in window)speechSynthesis.cancel();});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||!mobileOpen||dialog.open)return;
 mobileOpen=false;render();
 root.querySelector('.menu-toggle')?.focus({preventScroll:true});
});
window.addEventListener('hashchange',()=>{if('speechSynthesis' in window)speechSynthesis.cancel();render();});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pendingInstall=e;});
window.addEventListener('online',()=>{if(session)syncCloud(!ready).then(()=>{if(ready)render();});});
window.addEventListener('focus',()=>{if(session&&ready&&!snapshot?.dirty&&!dialog.open)syncCloud().then(ok=>{if(ok&&selectedRoute()[2]!=='video')render();});});
window.addEventListener('storage',e=>{if(e.key==='empurraozinho:session:v1'){const next=storedSession();if(next?.user.id!==session?.user.id){session=next;ready=false;s=base();dialog.close();if(next)openAccount();else render();}else if(next)session=next;}});
setInterval(tick,1000);
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{});
if(session)openAccount();else render();

let paintedGrid=null, paintedCells=new Set();
document.addEventListener('pointerdown',e=>{
 const cell=e.target.closest('[data-lab-action="tile"]');
 if(!cell||e.button!==0)return;
 paintedGrid=cell.closest('.square-grid');
 paintedCells=new Set([cell]);
});
document.addEventListener('pointermove',e=>{
 if(!paintedGrid||!e.buttons)return;
 const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-lab-action="tile"]');
 if(cell&&paintedGrid.contains(cell)&&!paintedCells.has(cell)){
  paintedCells.add(cell);
  labAction(cell);
 }
});
const stopPainting=()=>{paintedGrid=null;paintedCells.clear();};
document.addEventListener('pointerup',stopPainting);
document.addEventListener('pointercancel',stopPainting);
