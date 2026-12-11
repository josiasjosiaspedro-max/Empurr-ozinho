// Camada de resolução didática: não altera o enunciado, alternativas ou gabarito.
const pieces=s=>String(s||'').trim().split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú0-9])|;\s+(?=[A-ZÀ-Ú0-9])/u).map(x=>x.trim()).filter(Boolean);
const areaFormulas={
 'simples-0':'A = l². A é a área; l é a medida do lado do quadrado.',
 'simples-1':'A = c × l. c é o comprimento; l é a largura.',
 'simples-2':'A = b × h. b é a base; h é a altura perpendicular.',
 'simples-3':'A = π × r². r é o raio do círculo. Use π = 3.',
 'composta-0':'A total = A₁ + A₂; retângulo: c × l; quadrado: l².',
 'composta-1':'A total = A₁ + A₂; área de cada retângulo: c × l.',
 'composta-2':'A total = A₁ + A₂; retângulo: c × l; paralelogramo: b × h.',
 'composta-3':'A total = A₁ + A₂; trapézio: (B + b) × h ÷ 2; B e b são as bases, h é a altura. Retângulo: c × l.',
 'composta-4':'A total = A₁ + A₂ + A₃. Cada retângulo tem área c × l.',
 'composta-5':'A restante = A inteira − A retirada. Retângulo: c × l.',
 'composta-6':'A restante = A inteira − A retirada. Retângulo: c × l.'
};
function ruleFor(q,c){
 if(q.visual?.kind==='geometry-v17')return areaFormulas[q.family];
 const t=c.topicId,title=c.title,p=q.prompt;
 if(t==='16-2')return 'Evento certo: acontece sempre. Evento impossível: nunca acontece. Evento possível, mas não certo: pode acontecer ou não.';
 if(t==='16-3'&&/favoráveis|total/i.test(title)&&!q.answer.includes('/'))return /Total/.test(title)?'Some todos os resultados possíveis.':'Conte apenas os resultados que atendem ao pedido.';
 if(t==='14-1'&&/Diferença/.test(title))return /borda inteira/.test(p)?'P = 2 × (c + l). P é o perímetro, c é o comprimento e l é a largura.':'A = c × l. A é a área, c é o comprimento e l é a largura.';
 if(t==='14-2'&&/Construção|Cálculo/.test(title))return 'A = l² = l × l. A é a área; l é o lado.';
 if(t==='14-3'&&/Construção|Cálculo/.test(title))return 'A = c × l. c é o comprimento e l é a largura.';
 if(t==='14-4'&&/Triângulo e retângulo|Aplicação|Situações/.test(title))return 'A = (b × h) ÷ 2. b é a base e h é a altura perpendicular.';
 if(t==='15-2'&&/Construção da fórmula|Cálculo/.test(title))return 'V = a³ = a × a × a. V é o volume; a é a aresta.';
 if(t.startsWith('16-')&&/^\d+\/\d+$/.test(q.answer))return 'P = f ÷ t, quando as chances são iguais. f é a quantidade favorável; t é o total de resultados possíveis.';
 return c.summary;
}
export function detailedResolution(q,c){
 // O novo banco de volumes já fornece fórmulas e passos calculados por sólido.
 if(q.visual?.kind==='volume-v17')return q.steps;
 const rule=ruleFor(q,c),steps=q.visual?.kind==='geometry-v17'?q.steps.slice(1):pieces(q.reason);
 const first=q.hint||'Leia a pergunta e identifique o que precisa descobrir.';
 const result='Resposta: '+q.answer+'.';
 const out=[first,'Fórmula ou regra: '+rule,...steps.flatMap(pieces)];
 if(!out.some(s=>s===result))out.push(result);
 return [...new Set(out.filter(Boolean))];
}
export function applyDetailedResolutions(questions,byConcept){for(const q of Object.values(questions)){const c=byConcept[q.conceptId];if(c)q.steps=detailedResolution(q,c);}}
