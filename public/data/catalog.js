import './ch13.js';
import './ch14.js';
import './ch15.js';
import './ch16.js';
import {reviseVolume} from './volume-v17.js';
import {applyDetailedResolutions} from './resolution-v17.js';
import {reviseGeometry} from './geometry-v17.js';
import {prepare} from './engine.js';
import {presentQuestion} from './pedagogy.js';
export const chapters=prepare();
export const topics=chapters.flatMap(c=>c.topics);
export const concepts=topics.flatMap(t=>t.concepts);
export const byChapter=Object.fromEntries(chapters.map(c=>[c.id,c]));
export const byTopic=Object.fromEntries(topics.map(t=>[t.id,t]));
export const byConcept=Object.fromEntries(concepts.map(c=>[c.id,c]));
export const questions=Object.fromEntries([...concepts.flatMap(c=>[...c.examples,...c.training]),...topics.flatMap(t=>t.challenges.flat()),...chapters.flatMap(c=>[...c.finals.flat(),...c.balancedFinals.flat()]),...topics.flatMap(t=>t.simulation)].map(q=>[q.id,q]));

// Update only presentation fields after generating all banks, so saved attempts remain compatible.
for(const q of Object.values(questions)){Object.assign(q,presentQuestion(q,byConcept[q.conceptId]));}

reviseGeometry(chapters,questions);

reviseVolume(chapters,questions);
applyDetailedResolutions(questions,byConcept);
