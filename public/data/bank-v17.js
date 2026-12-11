// O catálogo guarda também as questões de versões antigas para abrir o progresso salvo.
const canonical=s=>s.normalize('NFC').replace(/\s+/g,' ').trim().toLocaleLowerCase('pt-BR');
export function registrarQuestoes(questions,gerar){
 const used=new Set(Object.values(questions).map(q=>canonical(q.prompt)));
 return (id,c,d,i,v,correct)=>{
  for(let attempt=0;attempt<1024;attempt++){
   const q=gerar(id,c,d,i,v,correct,attempt),key=canonical(q.prompt);
   if(used.has(key))continue;
   used.add(key);
   questions[id]=q;
   return q;
  }
  throw Error('Não foi possível gerar um enunciado inédito: '+id);
 };
}
