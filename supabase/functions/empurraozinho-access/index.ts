// Empurrãozinho: isolated key authentication. No student email required.
const url=Deno.env.get('SUPABASE_URL')!, service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const origin='https://empurraozinho.onrender.com';
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin'};
const reply=(value:unknown,status=200)=>new Response(JSON.stringify(value),{status,headers});
const hash=async(value:string)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))).map(x=>x.toString(16).padStart(2,'0')).join('');
const key=()=> 'EMP-'+Array.from(crypto.getRandomValues(new Uint8Array(16))).map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase().match(/.{4}/g)!.join('-');
const normalize=(v:string)=>v.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');
async function db(path:string,method='GET',body?:unknown){
 const r=await fetch(url+'/rest/v1/'+path,{method,headers:{apikey:service,Authorization:'Bearer '+service,'Content-Type':'application/json',Prefer:'return=representation'},...(body!==undefined?{body:JSON.stringify(body)}:{})});
 if(!r.ok)throw new Error('database');return await r.json().catch(()=>null);
}
const table='empurraozinho_students';
const fields='id,name,class_name,active,progress,revision,updated_at';
const idOk=(id:unknown)=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
const publicStudent=(r:any)=>({id:r.id,name:r.name,class_name:r.class_name,active:r.active,revision:r.revision,updated_at:r.updated_at,progress:r.progress});
async function isAdmin(token:string){
 if(!token)return false;
 const r=await fetch(url+'/auth/v1/user',{headers:{apikey:service,Authorization:'Bearer '+token}});
 if(!r.ok)return false;const u=await r.json();
 return idOk(u.id)&&(await db('empurraozinho_admins?select=user_id&user_id=eq.'+u.id)).length===1;
}
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return reply({message:'Método inválido'},405);
 try{
  if(Number(req.headers.get('content-length')||0)>2100000)return reply({message:'Dados excedem o limite.'},413);
  const raw=await req.text();if(new TextEncoder().encode(raw).length>2100000)return reply({message:'Dados excedem o limite.'},413);
  const b=JSON.parse(raw);const token=(req.headers.get('authorization')||'').replace(/^Bearer\s+/i,'');
  if(typeof b.action!=='string')return reply({message:'Operação inválida.'},400);
  if(b.action.startsWith('admin-')){
   if(!await isAdmin(token))return reply({message:'Acesso administrativo não autorizado.'},403);
   if(b.action==='admin-list'){const rows=await db(table+'?select='+fields+'&order=name.asc&limit=1000');return reply(rows.map(publicStudent));}
   if(b.action==='admin-create'){
    const name=String(b.name||'').trim(),class_name=String(b.class_name||'').trim();
    if(!name||name.length>120||class_name.length>60)return reply({message:'Confira nome e turma.'},400);
    const code=key();const [r]=await db(table+'?select='+fields,'POST',{name,class_name,key_hash:await hash(normalize(code))});return reply({...publicStudent(r),code});
   }
   if(!idOk(b.id))return reply({message:'Estudante inválido.'},400);
   let patch:any={};let code:string|undefined;
   if(b.action==='admin-rotate'){code=key();patch.key_hash=await hash(normalize(code));}
   else if(b.action==='admin-active'){if(typeof b.active!=='boolean')return reply({message:'Estado inválido.'},400);patch.active=b.active;if(!b.active){patch.key_hash=await hash(normalize(key()));}}
   else if(b.action==='admin-edit'){patch.name=String(b.name||'').trim();patch.class_name=String(b.class_name||'').trim();if(!patch.name||patch.name.length>120||patch.class_name.length>60)return reply({message:'Confira nome e turma.'},400);}
   else return reply({message:'Operação inválida.'},400);
   const [r]=await db(table+'?id=eq.'+b.id+'&select='+fields,'PATCH',patch);return r?reply({...publicStudent(r),...(code?{code}:{})}):reply({message:'Estudante não encontrado.'},404);
  }
  if(!['login','fetch','put'].includes(b.action))return reply({message:'Operação inválida.'},400);
  const code=normalize(b.action==='login'?String(b.code||''):token);
  if(!/^EMP[0-9A-F]{32}$/.test(code))return reply({message:'Chave inválida.'},401);
  if(b.action==='login'){
   const ip=req.headers.get('cf-connecting-ip')||req.headers.get('x-real-ip')||'unknown';
   const allowed=await db('rpc/empurraozinho_rate_limit','POST',{p_bucket:await hash(service+ip)});
   if(!allowed)return reply({message:'Muitas tentativas. Tente novamente em um minuto.'},429);
  }
  const digest=await hash(code), filter='key_hash=eq.'+digest+'&active=eq.true';
  const [r]=await db(table+'?'+filter+'&select='+fields);
  if(!r)return reply({message:'Chave inválida ou desativada.'},401);
  if(b.action==='login')return reply({id:r.id,name:r.name});
  if(b.action==='fetch')return reply({progress:r.progress,revision:r.revision,updated_at:r.updated_at});
  if(!Number.isSafeInteger(b.revision)||b.revision<0||!b.progress||typeof b.progress!=='object'||Array.isArray(b.progress))return reply({message:'Progresso inválido.'},400);
  const [saved]=await db(table+'?'+filter+'&revision=eq.'+b.revision+'&select=revision,updated_at','PATCH',{progress:b.progress,revision:b.revision+1,updated_at:new Date().toISOString()});
  return saved?reply(saved):reply({message:'Conflito de sincronização.'},409);
 }catch{return reply({message:'Não foi possível concluir a operação.'},500);}
});
