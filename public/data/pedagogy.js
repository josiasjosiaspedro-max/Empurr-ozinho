// Presentation-only layer: never regenerate IDs, answers or canonical option positions.
const instructions={
 '13-1':'Observe qual distância ou unidade está sendo pedida. Pense em um objeto conhecido e escolha a unidade ou o instrumento adequado.',
 '13-2':'Coloque as duas medidas na mesma unidade. Compare os números somente depois.',
 '13-3':'Veja a unidade de origem e a unidade pedida. Indo para unidades menores, multiplique; indo para maiores, divida.',
 '13-4':'Percorra a borda inteira. Some os lados na mesma unidade, sem contar nenhum duas vezes.',
 '13-5':'Marque cada lado do contorno. Se os lados são iguais, você pode multiplicar em vez de somar repetidamente.',
 '13-6':'Separe o que será percorrido ou coberto daquilo que ficará de fora. Converta as unidades antes de calcular.',
 '14-1':'Pense nos quadradinhos que cobrem a parte de dentro. Área mede superfície; perímetro mede a borda.',
 '14-2':'Imagine fileiras de quadradinhos iguais. Para a área, multiplique lado por lado; para encontrar o lado, procure dois fatores iguais.',
 '14-3':'Identifique as duas medidas do retângulo. Multiplique para achar a área ou divida a área para descobrir uma medida que falta.',
 '14-4':'Encontre a base e a altura perpendicular. O triângulo ocupa metade da área de um retângulo com essas medidas.',
 '14-5':'Separe a figura em partes conhecidas. Some as partes acrescentadas e subtraia as que não fazem parte da superfície.',
 '14-6':'Imagine abrir a caixa. Cada face do cubo é um quadrado; conte somente as faces que a pergunta pede.',
 '14-7':'Observe quais duas dimensões formam cada face da caixa. As faces opostas têm a mesma área.',
 '15-1':'Conte os cubinhos de uma camada. Depois considere todas as camadas, inclusive as escondidas.',
 '15-2':'Pense em uma base quadrada e em camadas iguais. Volume usa três dimensões, não apenas a área da base.',
 '15-3':'Calcule quantos cubinhos cabem na base e multiplique pela altura. Use as três medidas na mesma unidade.',
 '15-4':'Confira se o problema pede quanto cabe ou quanto já está no recipiente. Lembre que 1 L equivale a 1.000 mL.',
 '15-5':'Use as dimensões internas do recipiente. Lembre que 1 cm³ = 1 mL e 1 dm³ = 1 L.',
 '15-6':'Compare ou some massas na mesma unidade. Lembre que 1 kg = 1.000 g e 1 g = 1.000 mg.',
 '15-7':'Identifique se a pergunta pede volume, capacidade ou massa. Organize as unidades e as quantidades antes de calcular.',
 '16-1':'Pense em todos os resultados possíveis. Em um sorteio justo, conte quantos resultados atendem ao pedido.',
 '16-2':'Pergunte: acontece sempre, pode acontecer sem garantia ou nunca acontece nas condições dadas?',
 '16-3':'Conte os resultados favoráveis e todos os resultados possíveis. Se as chances são iguais, a probabilidade é favoráveis dividido pelo total.',
 '16-4':'Leia o título, os nomes das colunas e as categorias. Localize os dados de que precisa antes de calcular.',
 '16-5':'Leia o título, os rótulos e a escala. Compare os valores das colunas, não apenas sua aparência.',
 '16-6':'Leia os pontos na ordem do tempo. Para achar uma mudança, compare o valor final e o inicial.'
};
export const studyStrategy=c=>['14-5','15-3'].includes(c.topicId)&&c.examples?.[0]?.family?c.summary:instructions[c.topicId]||c.summary;
export function naturalPrompt(q){
 let p=q.prompt;
 const v=q.visual;
 // Keep the original bank generation and mathematical data intact.
 if(v&&['table','bars'].includes(v.kind)&&/^Na pesquisa para o .+? registrou os votos de fruta: maçã \d+, banana \d+, pera \d+\. /.test(p)){
  p=p.replace(/^Na pesquisa para o .+? registrou os votos de fruta: maçã \d+, banana \d+, pera \d+\. /,
   'Uma turma pesquisou quais frutas os estudantes preferem. Observe '+(v.kind==='table'?'a tabela':'o gráfico de colunas')+'. ');
 }
 if(v?.kind==='line'&&/acompanhou as visitas ao .+?: segunda \d+, terça \d+, quarta \d+, quinta \d+\. /.test(p)){
  p=p.replace(/^.+? acompanhou as visitas ao .+?: segunda \d+, terça \d+, quarta \d+, quinta \d+\. /,'O gráfico mostra o número de visitas a um local durante quatro dias. Observe os pontos. ');
 }
 // Remove generic project wording only where it has no mathematical function.
 p=p.replace(/Para montar um jogo, (\S+) analisa «/g,'$1 analisa esta situação: «')
 .replace(/Na investigação da turma, (\S+) tirou o cartão «/g,'$1 recebeu esta situação: «')
 .replace(/Em sua revisão, (\S+) sorteou o cartão «/g,'$1 encontrou esta situação: «')
 .replace(/Uma equipe precisa justificar o cartão «/g,'Uma equipe analisa a situação: «')
 .replace(/ peça\(s\)/g,' peça(s)'); 
 return p;
}
const numeric=s=>{const m=String(s).trim().match(/^(-?\d+(?:,\d+)?)(?:\s|$)/);return m?Number(m[1].replace(',','.')):null;};
export function mistakeAdvice(q,a,c){
 if(a===q.correct||!Number.isInteger(a)||a<0||a>=q.options.length)return '';
 const chosen=q.options[a], v=q.visual, n=numeric(chosen), t=c.topicId;
 const eq=x=>n!==null&&Math.abs(n-x)<1e-8;
 const fraction=s=>String(s).match(/^(\d+)\/(\d+)$/)?.slice(1).map(Number);
 const f=fraction(chosen), rightF=fraction(q.answer);
 if(f&&rightF){
  if(f[0]===rightF[1]&&f[1]===rightF[0])return 'Sua fração está invertida: a quantidade favorável fica em cima e o total de possibilidades embaixo.';
  if(f[1]!==rightF[1])return 'Confira o denominador da fração escolhida. Ele representa todos os resultados possíveis, não só os que interessam.';
  return 'O total está correto. Confira quantos resultados realmente atendem ao que foi pedido: esse número fica no numerador.';
 }
 if(v&&['rect','grid'].includes(v.kind)){
  const {x,y}=v;
  if(t.startsWith('13')&&eq(x*y))return 'Esse valor corresponde à multiplicação dos lados, que calcula área. A pergunta pede o comprimento da borda: some todos os lados.';
  if(t.startsWith('13')&&eq(x+y))return 'Você encontrou a soma de dois lados vizinhos. A volta completa de um retângulo tem dois lados de cada medida.';
  if(t.startsWith('14')&&eq(2*(x+y)))return 'Esse cálculo dá o perímetro da figura. Se a pergunta pede área, conte os quadradinhos que cobrem a superfície.';
 }
 if(v?.kind==='triangle'&&eq(v.x*v.y))return 'Esse valor é a área do retângulo de referência. Para achar a área de um triângulo, ainda é preciso dividir por 2.';
 if(v?.kind==='cube'&&t.startsWith('15')&&eq(v.x*v.y))return 'Esse valor conta uma camada da base. Confira quantas camadas existem e multiplique pela altura.';
 if(v?.kind==='compound'){
  const big=v.x*v.y,small=v.w*v.h;
  if(eq(big))return 'Esse valor considera apenas a peça principal. A parte menor também precisa ser acrescentada ou retirada.';
  if(eq(big+(v.subtract?1:-1)*small))return v.subtract?'O recorte não faz parte da superfície: retire sua área em vez de acrescentá-la.':'O anexo faz parte da superfície: acrescente sua área em vez de retirá-la.';
 }
 if(v&&['bars','line','table'].includes(v.kind)&&v.values.includes(n))return 'O número escolhido aparece nos dados. Confira se ele está na categoria ou no dia solicitado e se a pergunta pede o valor, uma soma ou uma diferença.';
 if(t==='16-2')return 'Compare a situação com estas três ideias: certo acontece sempre; possível mas não certo pode acontecer ou não; impossível nunca acontece nas condições dadas.';
 const original=q.mistakes?.[a];
 if(original&&!/Confira a etapa do cálculo|não corresponde à informação pedida/.test(original))return original;
 return 'Você escolheu '+chosen+'. '+studyStrategy(c)+' Confira os dados e refaça a operação indicada abaixo.';
}
export function presentQuestion(q,c){
 return {...q,displayPrompt:naturalPrompt(q),mistakes:q.options.map((_,i)=>mistakeAdvice(q,i,c)),steps:[studyStrategy(c),q.reason,'Resposta: '+q.answer+'.']};
}
