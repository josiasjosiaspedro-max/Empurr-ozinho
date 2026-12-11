import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {topics} from '../public/data/catalog.js';
import {durations} from '../public/data/video-durations.js';
for(const t of topics){
 const path='public/videos/'+t.id;
 const meta=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','stream=codec_name,codec_type,width,height:format=duration','-of','json',path+'.mp4']));
 const picture=meta.streams.find(s=>s.codec_type==='video');
 const sound=meta.streams.find(s=>s.codec_type==='audio');
 assert.equal(picture.codec_name,'h264',t.id);
 assert.equal(picture.width,768,t.id);
 assert.equal(sound?.codec_name,'aac',t.id);
 assert.equal(Math.round(Number(meta.format.duration)),durations[t.id],t.id);
 const captions=readFileSync(path+'.vtt','utf8');
 assert(captions.startsWith('WEBVTT\n'),t.id);
 assert.equal(captions.match(/-->/g).length,3*t.concepts.length+2,t.id);
}
console.log('26 videoaulas H.264/AAC, durações e legendas verificadas.');
