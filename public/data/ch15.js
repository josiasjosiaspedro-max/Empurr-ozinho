import {region,mission,concept,model,solved,choice,fmt} from './engine.js';
const M=mission,S=solved;
const N=(title,exp,summary,fn)=>concept(title,exp,summary,model(fn));
const P=(title,exp,summary,cases,q)=>concept(title,exp,summary,choice(cases,()=>q,(item,a)=>`${summary} Para “${item}”, a resposta é “${a}”.`));
region('15','Vale dos Volumes','Medidas de volume, capacidade e massa','Empilhe cubinhos, encha recipientes e coloque grandezas na balança.','box','peach');
M('Conceito de volume','box','cube');
P('Espaço ocupado por um objeto','Um bloco sobre a mesa ocupa espaço. A medida do espaço ocupado é o volume. Imagine preencher esse espaço com cubinhos de mesmo tamanho.','Volume mede o espaço tridimensional ocupado.',[
['espaço ocupado por um bloco de madeira','volume','área da base','massa','perímetro'],['medida do espaço de um cubo de gelo','volume','massa','temperatura','área de uma face'],['quantidade de líquido que cabe numa jarra até a borda','capacidade','comprimento','massa da jarra','perímetro'],['superfície pintada do lado de fora da caixa','área','volume','massa','capacidade']
],'Qual grandeza corresponde à descrição?');
const cubes=(title,exp,summary,kind)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const equal=kind==='cube', x=a%6+2,y=equal?x:b%5+2,z=equal?x:c%4+2, h=d===2&&!equal?1:0;
 const result=x*y*(z-h);
 return S(`Para a maquete do ${o}, ${p} montou ${z} camadas de ${x} por ${y} cubinhos${kind==='units'?', de aresta 1 cm':''}. ${h?'Retirou a camada de cima. ':''}Qual ${kind==='units'?'é o volume que ficou':'é a quantidade total de cubinhos restantes'}?`,result,`Uma camada: ${x} × ${y} = ${x*y}. ${h?`Sobram ${z-1} camadas. `:''}Multiplique por ${z-h}: ${x*y} × ${z-h} = ${result}.`,'Conte uma camada e veja quantas camadas são iguais.',kind==='units'?'cm³':'',[x*y,x+y+z,x*y*(z+1)],{kind:'cube',x,y,z,removedLayers:h});
});
cubes('Contagem de cubinhos','Conte os cubinhos de baixo, em linha e coluna. Depois conte as camadas, inclusive as partes escondidas.','Cubinhos = quantidade em uma camada × número de camadas.','count');
cubes('Unidades cúbicas','Um cubinho de aresta 1 cm ocupa 1 cm³. O expoente 3 lembra as três dimensões do cubinho.','cm³ mede volume usando cubinhos de aresta 1 cm.','units');
M('Volume do cubo','box','cube');
P('Identificação da aresta','Uma aresta é a linha reta onde duas faces se encostam. No cubo, todas as arestas têm a mesma medida.','Arestas ligam vértices vizinhos. Cubo tem 12 arestas iguais.',[
['a linha entre duas faces vizinhas','aresta','vértice','face','volume'],['cada canto do cubo','vértice','aresta','face','base inteira'],['a superfície plana quadrada','face','vértice','aresta','volume'],['a quantidade de linhas onde duas faces se encontram','12 arestas','8 arestas','6 arestas','4 arestas']
],'Qual termo descreve o cartão?');
cubes('Construção com cubinhos','Forme uma base quadrada. Para virar um cubo, empilhe a mesma quantidade de camadas que há de cubinhos na aresta.','Uma aresta de n cubinhos dá n camadas de n × n cubinhos.','cube');
const volume=(title,exp,summary,equal)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+2,y=equal?x:b+3,z=equal?x:c+2,n=x*y*z,k=d===2?2:1;
 return S(`${p} fez ${k} caixa(s) para o ${o}. ${equal?`Cada caixa é um cubo de aresta ${x} cm.`:`Cada caixa é um bloco de ${x} cm por ${y} cm por ${z} cm.`} Qual é ${k===2?'a soma dos volumes':'o volume'}?`,n*k,`Uma base tem ${x} × ${y} = ${x*y} cm². Multiplique pela altura: ${x*y} × ${z} = ${n} cm³.${k===2?` Para duas caixas: 2 × ${n} = ${2*n} cm³.`:''}`,'Comece pela base e multiplique pela altura.','cm³',[x*y*k,(x+y+z)*k,2*(x*y+x*z+y*z)*k],{kind:'cube',x,y,z});
});
volume('Construção da fórmula do cubo','A base tem a × a cubinhos de lado unitário. Há a camadas iguais, então multiplique por a mais uma vez.','V = a × a × a, ou a³. a é a aresta e V é o volume.',true);
volume('Cálculo do volume do cubo','Uma aresta de 4 cm dá 4 × 4 quadradinhos na base e 4 camadas. O volume é 64 cm³.','Eleve a medida da aresta ao cubo e use a unidade cúbica.',true);
M('Volume do paralelepípedo','layers','cuboid');
P('Comprimento, largura e altura no volume','O bloco tem três dimensões. Use comprimento e largura para organizar uma camada. Use a altura para contar quantas camadas cabem.','Na posição indicada, a base usa comprimento e largura. A pilha cresce na altura.',[
['dimensão que conta camadas empilhadas da base para o topo','altura','comprimento','largura','contorno da base'],['dimensões usadas para montar cada camada retangular','comprimento e largura','altura e volume','apenas altura','massa e altura'],['medida horizontal da esquerda à direita no desenho da base','comprimento','altura','volume','área'],['medida da frente até o fundo no desenho da base','largura','altura','perímetro inteiro','volume']
],'Que dimensão ou par de dimensões corresponde à descrição?');
cubes('Cubinhos em camadas','Desenhe a primeira camada como um retângulo. Ao empilhar camadas iguais, cada nova camada acrescenta a mesma quantidade de cubinhos.','Volume em unidades cúbicas = cubinhos por camada × camadas.','count');
volume('Construção da fórmula do paralelepípedo','A base de um bloco retangular tem área c × l. Multiplicar pela altura h conta todas as camadas do sólido.','V = c × l × h. c é comprimento, l é largura e h é altura.',false);
volume('Cálculo do volume do paralelepípedo','Um bloco de 5 cm por 3 cm por 2 cm tem 15 cubinhos em cada camada e duas camadas. Seu volume é 30 cm³.','Multiplique as três dimensões na mesma unidade e escreva a unidade cúbica.',false);
M('Medidas de capacidade','drop','water');
P('Conceito de capacidade','Capacidade indica quanto cabe dentro de um recipiente. Uma garrafa pode estar na metade e ainda ter a mesma capacidade quando cheia.','Capacidade é o máximo que cabe no recipiente, e não o que já está dentro.',[
['uma garrafa de 2 L com 1 L de água','capacidade de 2 L','capacidade de 1 L','massa de 2 kg','volume de água de 2 L'],['uma jarra de 900 mL com apenas 300 mL dentro','capacidade de 900 mL','capacidade de 300 mL','massa de 900 g','volume de líquido de 900 mL'],['um balde vazio que suporta 10 L','capacidade de 10 L','capacidade de 0 L','massa de 10 g','volume de líquido de 10 L'],['um frasco de 500 mL que está pela metade','capacidade de 500 mL','capacidade de 250 mL','massa de 500 g','volume de líquido de 500 mL']
],'Qual alternativa registra a capacidade?');
const conv=(title,exp,summary,units,factor)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const rev=d===1, x=rev?a*factor+b*factor/10:(d===2?a+c/10:a), v=rev?x/factor:x*factor, from=units[+rev],to=units[+!rev];
 return S(`${p} anotou ${fmt(x)} ${from} numa atividade com o ${o}. Qual é o valor equivalente em ${to}?`,v,`Como 1 ${units[0]} = ${factor} ${units[1]}, faça ${fmt(x)} ${rev?'÷':'×'} ${factor} = ${fmt(v)} ${to}.`,'Verifique se a unidade pedida é maior ou menor.',to,[x,v/10,v*10]);
});
conv('Litro e mililitro','O litro aparece em garrafas e jarras. O mililitro é uma parte pequenininha do litro. 1 litro contém 1 000 mililitros.','1 L = 1 000 mL. Meio litro = 500 mL.',['L','mL'],1000);
conv('Transformação de unidades de capacidade','De litro para mililitro, multiplique por 1 000. De mililitro para litro, divida por 1 000.','L → mL: × 1 000. mL → L: ÷ 1 000.',['L','mL'],1000);
const comparison=(title,exp,summary,big,small)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a*1000,y=x+(b%2?1:-1)*(b*70+c), n=d===2?Math.abs(x-y):d===0?Math.max(x,y):Math.min(x,y);
 return S(`Na atividade do ${o}, ${p} comparou ${a} ${big} e ${y} ${small}. Em ${small}, determine ${['a maior medida','a menor medida','a diferença entre as medidas'][d]}.`,n,`${a} ${big} = ${x} ${small}. Compare ${x} e ${y}.${d===2?` A diferença é ${Math.max(x,y)} − ${Math.min(x,y)} = ${n} ${small}.`:''}`,'Reescreva os dois valores na unidade menor.',small,[x,y,x+y,a+y]);
});
comparison('Comparação de capacidades','Compare os recipientes na mesma unidade. 1,2 L equivalem a 1 200 mL, então cabem mais que em 1 100 mL.','Para comparar L e mL, transforme litros em mililitros.','L','mL');
M('Relação entre volume e capacidade','shuffle','water');
P('Diferença entre volume e capacidade','O volume externo descreve o espaço ocupado pela caixa inteira. A capacidade descreve o espaço interno disponível para encher. Paredes espessas podem reduzir a capacidade.','Volume descreve espaço ocupado. Capacidade descreve quanto cabe dentro.',[
['duas caixas têm as mesmas medidas externas, mas espessuras diferentes','mesmo volume externo e capacidades diferentes','mesma capacidade obrigatoriamente','mesma massa obrigatoriamente','volume externo necessariamente diferente'],['uma jarra vazia comparada com a mesma jarra cheia','a capacidade permanece igual','a capacidade dobra','o volume externo zera','a capacidade passa a zero'],['um cubo maciço e um cubo oco com as mesmas medidas externas','mesmo volume externo','mesma capacidade','mesma massa','o oco tem menor volume externo'],['a quantidade máxima de água num pote','capacidade','massa do pote','perímetro do pote','volume externo do pote']
],'Qual afirmação é correta?');
const equalUnits=(title,u1,u2)=>N(title,`Um recipiente com ${u1==='dm³'?'1 dm³':'1 cm³'} de espaço interno comporta 1 ${u2}. A unidade muda, mas o número permanece igual.`,`1 ${u1} = 1 ${u2}. O valor numérico é preservado.`,(a,b,c,d,o,p)=>{
 const x=d===2?a+b/10:a*b, from=d===1?u2:u1,to=d===1?u1:u2;
 return S(`O recipiente do ${o} de ${p} comporta ${fmt(x)} ${from} até a borda. Qual é o registro equivalente em ${to}?`,x,`Cada 1 ${from} corresponde a 1 ${to}. Logo ${fmt(x)} ${from} = ${fmt(x)} ${to}.`,'Nesta relação, cada unidade equivale a exatamente uma da outra.',to,[x*10,x*1000,x/1000]);
});
equalUnits('Litro e decímetro cúbico','dm³','L');
equalUnits('Mililitro e centímetro cúbico','cm³','mL');
const tank=(title,exp,summary)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+12,y=b+8,z=c+4,v=x*y*z, used=d===2?100:0;
 return S(`O recipiente retangular de ${p} para o ${o} tem dimensões internas de ${x}, ${y} e ${z} cm. ${used?'Já contém 100 mL. ':''}Quantos mililitros ainda cabem?`,v-used,`Volume interno: ${x} × ${y} × ${z} = ${v} cm³, equivalentes a ${v} mL.${used?` Tire os 100 mL já presentes: ${v-used} mL.`:''}`,'Calcule o volume interno e use 1 cm³ = 1 mL.','mL',[v/1000,x*y,v+100],{kind:'cube',x,y,z});
});
tank('Aplicações cotidianas de volume e capacidade','Meça o interior de uma caixa ou recipiente retangular. O volume de dentro indica quanto cabe quando ele estiver cheio.','Use as medidas internas e a relação 1 cm³ = 1 mL.');
M('Medidas de massa','scale','balance');
P('Conceito de massa','Massa indica a quantidade de matéria de um objeto. Um saco de arroz e uma caixa vazia podem parecer grandes, mas ter massas diferentes.','Massa pode ser medida em kg, g ou mg.',[
['um pacote rotulado com 500 g','massa','capacidade','área','comprimento'],['um saco registrado com 2 kg','massa','volume','altura','perímetro'],['uma garrafa rotulada com 1 L','capacidade','massa','altura','área'],['um comprimido com indicação de 20 mg de um componente','massa','capacidade','volume externo','distância']
],'Qual grandeza está sendo medida?');
P('Instrumentos para medir massa','Coloque o objeto sobre a balança. Para descobrir apenas a massa do conteúdo, zere a balança com o recipiente vazio ou desconte sua massa.','Use balança. Massa do conteúdo = massa total − massa do recipiente vazio.',[
['medir a massa de ingredientes secos','balança de cozinha','régua','cronômetro','fita métrica'],['medir somente a massa da farinha em uma tigela','zerar com a tigela vazia','zerar com a tigela já cheia','somar a massa da tigela duas vezes','usar uma régua'],['a massa do conjunto é 700 g, tigela vazia tem 200 g','500 g de conteúdo','900 g de conteúdo','700 g de conteúdo','200 g de conteúdo'],['medir a massa de um caminhão','balança rodoviária','régua de 30 cm','fita de costura','copo medidor']
],'Qual alternativa resolve a situação?');
conv('Quilograma, grama e miligrama','O quilograma é útil para massas maiores. O grama cabe bem em receitas e o miligrama em massas muito pequenas.','1 kg = 1 000 g e 1 g = 1 000 mg.',['g','mg'],1000);
conv('Transformação de unidades de massa','O número muda quando a unidade muda, mas a massa não. De quilogramas para gramas, multiplique por 1 000. No sentido inverso, divida.','kg → g: × 1 000. g → kg: ÷ 1 000.',['kg','g'],1000);
comparison('Comparação de massas','Transforme antes de comparar. 2 kg = 2 000 g, então é maior que 1 800 g.','Reescreva massas na mesma unidade antes de comparar.','kg','g');
M('Situações-problema','flag','balance');
const packages=(title,exp,summary,item,unit)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a*50+b*10,k=c,goal=k*x+(d===2?100:0);
 return S(`${p} reservou ${k} ${item} de ${x} ${unit} cada para o ${o}. ${d===2?`Acrescentou uma porção de 100 ${unit}. `:''}Qual é a medida total?`,goal,`Some ${k} medidas iguais: ${k} × ${x} = ${k*x} ${unit}.${d===2?` Acrescente 100: ${k*x} + 100 = ${goal} ${unit}.`:''}`,'Multiplique a medida de uma porção pela quantidade de porções.',unit,[x+k,x+k*100,k*x+200]);
});
packages('Embalagens','Leia a informação da embalagem. Para achar a capacidade somada de várias iguais, multiplique a capacidade de uma pela quantidade.','Capacidade total = quantidade de embalagens × capacidade de uma.','caixas de bebida','mL');
packages('Receitas','Para repetir uma receita, multiplique a massa de cada ingrediente pelo número de receitas. Só depois some uma porção extra, se houver.','Massa do ingrediente = quantidade de receitas × massa por receita.','porções de farinha','g');
packages('Compras','Compare as massas ou capacidades dos pacotes em uma unidade comum. Some apenas o que realmente entrou na compra.','A massa dos pacotes juntos é a soma das massas, na mesma unidade.','pacotes de grãos','g');
tank('Recipientes','Para descobrir quanto ainda cabe, calcule a capacidade total e desconte o que já está dentro.','Espaço disponível = capacidade − quantidade já presente.');
N('Problemas com volume, capacidade e massa','Volume, capacidade e massa medem grandezas diferentes. Organize cada informação em sua unidade. Em problemas com água, use uma relação de massa apenas se ela for dada.','1 cm³ = 1 mL. Para a atividade, considere 1 g por mL de água quando indicado.',(a,b,c,d,o,p)=>{
 const x=a+5,y=b+3,z=c+3, v=x*y*z,k=d===2?2:1, pot=20+b*10, n=k*(v+pot);
 return S(`${p} enche ${k} recipiente(s) idêntico(s) do ${o}, com medidas internas ${x} × ${y} × ${z} cm. Cada recipiente vazio tem ${pot} g e 1 mL de água tem massa de 1 g. Qual a massa total dos recipientes cheios?`,n,`Cabem ${v} cm³ = ${v} mL em cada um, ou ${v} g de água. Some a embalagem: ${v} + ${pot} = ${v+pot} g.${k===2?` Duas pesam ${n} g no total.`:''}`,'Calcule quanto cabe e depois some a massa do recipiente.','g',[k*v,k*pot,n+pot],{kind:'cube',x,y,z});
});
