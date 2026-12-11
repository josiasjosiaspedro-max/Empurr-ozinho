import {base,clean} from './state.js';
const URL='https://whdvgdbczhhlxtzdkbjv.supabase.co';
const KEY='sb_publishable_B2u0lVhCMR_ovujCTwu0Fg_nzey4XJ8';
const SESSION='empurraozinho:session:v1';
const localKey=id=>'empurraozinho:account:'+id;
const read=(key)=>{try{return JSON.parse(localStorage.getItem(key));}catch{return null;}};
export const storedSession=()=>read(SESSION);
export const accountSnapshot=id=>read(localKey(id));
export function remember(session){if(session)localStorage.setItem(SESSION,JSON.stringify(session));else localStorage.removeItem(SESSION);}
export function cacheAccount(id,data){localStorage.setItem(localKey(id),JSON.stringify(data));}
export function removeAccountCache(id){localStorage.removeItem(localKey(id));}
async function request(path,method='GET',data,token,extra={}){
 const res=await fetch(URL+path,{method,headers:{apikey:KEY,...(token?{Authorization:'Bearer '+token}:{}),...(data?{'Content-Type':'application/json'}:{}),...extra},...(data?{body:JSON.stringify(data)}:{})});
 const body=await res.json().catch(()=>null);
 if(!res.ok){const err=new Error(body?.msg||body?.message||body?.error_description||'Não foi possível concluir a operação.');err.status=res.status;err.code=body?.error_code||body?.code;throw err;}
 return body;
}
function sessionFrom(body){return body?.access_token&&body?.user?.id?{access_token:body.access_token,refresh_token:body.refresh_token,expires_at:body.expires_at||Math.floor(Date.now()/1000)+body.expires_in,user:{id:body.user.id,email:body.user.email}}:null;}
export async function authenticate(email,password,signup=false){
 const body=await request('/auth/v1/'+(signup?'signup':'token?grant_type=password'),'POST',{email,password});
 return sessionFrom(body);
}
export async function renew(session){if(session.kind==='key')return session;if(session.expires_at>Date.now()/1000+60)return session;const next=sessionFrom(await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token}));if(!next)throw Error('Sessão inválida.');return next;}
export async function logout(session){if(session&&session.kind!=='key')await request('/auth/v1/logout?scope=local','POST',undefined,session.access_token);}
export async function fetchProgress(session){if(session.kind==='key')return access('fetch',{},session.access_token);const rows=await request('/rest/v1/empurraozinho_progress?select=progress,revision,updated_at&user_id=eq.'+encodeURIComponent(session.user.id),'GET',undefined,session.access_token);return rows[0]||null;}
export async function putProgress(session,progress,revision){if(session.kind==='key'){try{return await access('put',{progress,revision},session.access_token);}catch(e){if(e.status===409)return null;throw e;}}
 const id=session.user.id, row={user_id:id,progress,revision:revision+1,updated_at:new Date().toISOString()};
 try{const rows=await request('/rest/v1/empurraozinho_progress'+(revision?'?user_id=eq.'+encodeURIComponent(id)+'&revision=eq.'+revision:''),revision?'PATCH':'POST',row,session.access_token,{Prefer:'return=representation'});return rows?.[0]||null;}catch(e){if(e.status===409)return null;throw e;}
}
// Combine independent achievements, retain the highest scoring attempt for a repeated bank,
// and prefer the most recently edited device for the current study position.
export function mergeProgress(remote,local,localNewer=true){
 const a=clean(remote||base()), b=clean(local||base()), older=localNewer?a:b,newer=localNewer?b:a;
 const out={...older,...newer};
 for(const k of ['learned','guided','trained','watched','study'])out[k]={...older[k],...newer[k]};
 if(!out.profile.name)out.profile=older.profile;
 out.history={};out.drafts={...older.drafts,...newer.drafts};
 for(const k of new Set([...Object.keys(a.history),...Object.keys(b.history)])){
  const all=new Map();for(const r of [...a.history[k]||[],...b.history[k]||[]])all.set(r.id,r);
  // clean() only validates the first attempt per question bank; keep the best genuine
  // validated attempt first when two devices independently completed the same bank.
  const rows=[...all.values()].sort((x,y)=>x.date-y.date);
  const groups=new Map();for(const r of rows){const bank=r.ids[0];if(!groups.has(bank))groups.set(bank,[]);groups.get(bank).push(r);}
  for(const group of groups.values()){const winner=group.filter(r=>r.validated).sort((x,y)=>y.hits-x.hits||x.date-y.date)[0];if(winner&&group[0]!==winner){const i=rows.indexOf(group[0]),j=rows.indexOf(winner);[rows[i],rows[j]]=[rows[j],rows[i]];}}
  out.history[k]=rows;
  if(rows.some(r=>r.id===out.drafts[k]?.id))delete out.drafts[k];
 }
 for(const k of new Set([...Object.keys(a.drafts),...Object.keys(b.drafts)])){
  const x=a.drafts[k],y=b.drafts[k];if(x&&y&&x.id===y.id&&out.drafts[k]){const d={...x,...(localNewer?y:x)};d.answers=d.ids.map((_,i)=>(localNewer?y.answers[i]??x.answers[i]:x.answers[i]??y.answers[i])??null);d.marked=[...new Set([...x.marked,...y.marked])];out.drafts[k]=d;}
 }
 const errors=new Map();for(const e of [...a.errors,...b.errors]){const p=errors.get(e.id);errors.set(e.id,{...p,...e,reviewed:!!(p?.reviewed||e.reviewed),solved:!!(p?.solved||e.solved)});}out.errors=[...errors.values()];
 return clean(out);
}

export function access(action,data={},token){return request('/functions/v1/empurraozinho-access','POST',{action,...data},token);}
export async function authenticateKey(code){const value=String(code).trim();const user=await access('login',{code:value});return {kind:'key',access_token:value,user:{id:user.id,name:user.name}};}
