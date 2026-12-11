// Mantém os índices canônicos das respostas: históricos e backups 1.1 continuam válidos.
export function optionOrder(id, attempt='') {
 let seed=2166136261;
 for(const ch of `${id}|${attempt}`) seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
 const order=[0,1,2,3];
 for(let i=3;i>0;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[order[i],order[j]]=[order[j],order[i]];}
 return order;
}
export const latestPercent=(s,key)=>{const r=s.history[key]?.reduce((last,row)=>!last||row.date>=last.date?row:last,null);return r?Math.round(100*r.hits/r.ids.length):null;};
// Treino de recuperação: itens do mesmo conceito, preferindo o nível adequado e inéditos na sessão.
export function adaptiveQuestion(t,c,level,used=[]){
 const rank=['Fácil','Intermediário','Difícil'];
 const pool=[...t.simulation,...c.training].filter(q=>q.conceptId===c.id&&!used.includes(q.id));
 return [...pool].sort((a,b)=>Math.abs(rank.indexOf(a.difficulty)-level)-Math.abs(rank.indexOf(b.difficulty)-level))[0]||null;
}

export function adaptiveLevel(previous,correct,streak){return Math.max(0,Math.min(2,previous+(correct?(streak>=2?1:0):-1)));}
