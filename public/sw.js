const SHELL='empurr-app-v17-qa1';
const VIDEO='empurr-video';
const core=['./','./index.html','./manifest.webmanifest','./manifest.webmanifest?v=13-icone','./style.css','./app.js','./app.js?v=17-qa1','./visuals.js',
 './data/bank-v17.js','./data/geometry-v17.js','./data/volume-v17.js','./data/resolution-v17.js','./data/pedagogy.js','./data/teaching.js','./data/video-durations.js','./data/video-resources.js','./data/catalog.js','./data/engine.js','./data/improvements.js','./data/cloud.js','./data/state.js','./data/icons.js','./data/ch13.js','./data/ch14.js','./data/ch15.js','./data/ch16.js',
 ...['logo.svg','icon-192.png','icon-512.png','icone-oficial-192-v13.png','icone-oficial-512-v13.png','hero.webp','mascot.webp','mascot-thoughtful.webp','mascot-happy.webp','13.webp','14.webp','15.webp','16.webp','dm-sans.woff2','outfit.woff2'].map(x=>'./assets/'+x),
 ...[6,7,7,6].flatMap((count,c)=>Array.from({length:count},(_,t)=>'./videos/'+(13+c)+'-'+(1+t)+'.webp'))];
self.addEventListener('install',event=>event.waitUntil(caches.open(SHELL).then(cache=>cache.addAll(core.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('empurr-app-')&&key!==SHELL).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.pathname.includes('/videos/')){
  event.respondWith((async()=>{
   const stored=await (await caches.open(VIDEO)).match(req.url);
   if(!stored)return (await caches.open(SHELL)).match(req.url).then(poster=>poster||fetch(req));
   const range=req.headers.get('Range');if(!range)return stored;
   const parts=/^bytes=(\d+)-(\d*)$/.exec(range);
   const data=await stored.arrayBuffer(), start=parts?Number(parts[1]):0,end=parts?.[2]?Math.min(Number(parts[2]),data.byteLength-1):data.byteLength-1;
   if(start>end)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${data.byteLength}`}});
   return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Range':`bytes ${start}-${end}/${data.byteLength}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes','Content-Type':stored.headers.get('Content-Type')||'video/mp4'}});
  })());
 }else{
  event.respondWith((async()=>{
   const cache=await caches.open(SHELL);
   if(req.mode==='navigate'||url.pathname.endsWith('/app.js')||url.pathname.endsWith('/manifest.webmanifest')){
    try{const fresh=await fetch(req,{cache:'no-cache'});if(fresh.ok){await cache.put(req,fresh.clone());return fresh;}}catch{}
   }
   const stored=await cache.match(req);
   if(stored)return stored;
   try{return await fetch(req);}
   catch(error){if(req.mode==='navigate')return cache.match('./index.html');throw error;}
  })());
 }
});
