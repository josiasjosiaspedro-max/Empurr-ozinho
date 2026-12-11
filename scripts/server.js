import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {join,resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../public',import.meta.url)).replace(/\/$/,'');
const packageFile=process.env.EMPURRAO_PACKAGE?resolve(process.env.EMPURRAO_PACKAGE):null;
const downloadPath='/baixar/Empurraozinho.zip';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.mp4':'video/mp4','.json':'application/json','.vtt':'text/vtt; charset=utf-8'};
createServer(async (req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const download=pathname===downloadPath&&packageFile;
  const file=download||resolve(join(root,pathname==='/'?'index.html':pathname));
  if(!download&&!file.startsWith(root+sep)) {res.writeHead(403).end();return;}
  const info=await stat(file);
  if(!info.isFile()){res.writeHead(404).end();return;}
  const headers={'Content-Type':download?'application/zip':types[extname(file)]||'application/octet-stream','Accept-Ranges':'bytes'};
  if(download){
   headers['Content-Disposition']='attachment; filename="Empurraozinho.zip"';
   headers['Cache-Control']='private, no-store';
  }
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
  if(range){
   const start=Number(range[1]),end=range[2]?Math.min(Number(range[2]),info.size-1):info.size-1;
   if(start>end){res.writeHead(416,{'Content-Range':`bytes */${info.size}`}).end();return;}
   res.writeHead(206,{...headers,'Content-Length':end-start+1,'Content-Range':`bytes ${start}-${end}/${info.size}`});
   if(req.method==='HEAD'){res.end();return;}
   createReadStream(file,{start,end}).pipe(res);
  }else{
   res.writeHead(200,{...headers,'Content-Length':info.size});
   if(req.method==='HEAD'){res.end();return;}
   createReadStream(file).pipe(res);
  }
 }catch{res.writeHead(404,{'Content-Type':'text/plain'}).end('Arquivo não encontrado');}
}).listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('Empurrãozinho pronto'));
