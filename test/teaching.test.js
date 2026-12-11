import test from 'node:test';
import assert from 'node:assert/strict';
import {concepts,topics} from '../public/data/catalog.js';
import {teachingFor,teachingCount} from '../public/data/teaching.js';
import {referenceFor} from '../public/data/video-resources.js';
test('Todos os conceitos têm explicação e exemplo autorais',()=>{
 assert.equal(teachingCount,concepts.length);
 for(const c of concepts){const t=teachingFor(c);assert.ok(t.explanation.length>55,c.id);assert.ok(t.example.length>25,c.id);}
});
test('Todas as missões têm referência de vídeo externa',()=>{
 for(const t of topics){const ref=referenceFor(t.id);assert.ok(ref,t.id);assert.match(ref[1],/^[A-Za-z0-9_-]{11}$/);}
});
