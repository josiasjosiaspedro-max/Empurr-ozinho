import {mkdtempSync,writeFileSync,openSync,closeSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {topics,byChapter} from '../public/data/catalog.js';
const dir=mkdtempSync(join(tmpdir(),'empurr-video-'));
const file=join(dir,'lessons.json');
try{
  writeFileSync(file,JSON.stringify(topics.map(t=>({id:t.id,title:t.title,ch:byChapter[t.chapterId].title,
    concepts:t.concepts.map(c=>({title:c.title,summary:c.summary,explain:c.explain,example:c.examples[0]}))}))));
  const fd=openSync(file,'r');
  const result=spawnSync('python3',['scripts/videos.py'],{stdio:[fd,'inherit','inherit']});
  closeSync(fd);
  process.exitCode=result.status||0;
  if(result.error)throw result.error;
}finally{
  rmSync(dir,{recursive:true,force:true});
}
