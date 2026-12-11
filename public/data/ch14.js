import {region,mission,concept,model,solved,choice,fmt} from './engine.js';
const M=mission, S=solved;
const N=(title,exp,summary,fn)=>concept(title,exp,summary,model(fn));
const P=(title,exp,summary,cases,q)=>concept(title,exp,summary,choice(cases,()=>q,(item,a)=>`${summary} Ao aplicar isso a “${item}”, chegamos a “${a}”.`));
const V=(kind,x,y,z)=>({kind,x,y,z});
region('14','Ilha das Áreas','Medidas de superfície','Explore malhas, cubra superfícies e abra sólidos em planificações.','grid','sky');
M('Conceito de área e malha quadriculada','grid','grid');
P('Superfície de uma figura','Pense em um tapete cobrindo parte do piso. A superfície é a parte de dentro que o tapete cobre. Área é a medida dessa parte.','Área mede a superfície coberta.',[
['pintar completamente uma parede','superfície da parede','perímetro','altura sozinha','volume interno'],['colar um adesivo cobrindo um cartaz','superfície do cartaz','borda do cartaz','massa do cartaz','distância até o cartaz'],['colocar piso em toda a sala','superfície do chão','perímetro do chão','altura da sala','volume da sala'],['plantar grama em todo um jardim','superfície do jardim','contorno da cerca','massa da terra','altura das plantas']
],'Que parte precisa ser medida?');
N('Contagem de quadradinhos','Cada quadradinho da malha vale uma unidade quadrada. Conte uma linha e veja quantas linhas iguais a figura tem.','Quadradinhos de um retângulo = linhas × quadradinhos por linha.',(a,b,c,d,o,p)=>{
 const x=a%7+2,y=b%5+2,g=d===2?c:0;
 return S(`${p} desenhou o ${o} em uma malha de ${x} colunas e ${y} linhas. ${g?`Apagou ${g} quadradinhos. `:''}Quantos quadradinhos ficaram cobertos?`,x*y-g,`Havia ${x} × ${y} = ${x*y} quadradinhos.${g?` Retire ${g}: sobram ${x*y-g}.`:''}`,'Conte uma linha e multiplique pela quantidade de linhas.','',[x+y,x*y+g,x*y-x],V('grid',x,y,g));
});
N('Unidades quadradas','Um quadrado de 1 cm de lado tem área de 1 cm². O pequeno 2 lembra que medimos duas dimensões.','cm² é a área de um quadrado de lado 1 cm. m² usa quadrados de lado 1 m.',(a,b,c,d,o,p)=>{
 const u=d===0?'cm':'m', n=a*b;
 return S(`${p} cobriu o ${o} com ${a} fileiras de ${b} quadrados, cada um de lado 1 ${u}. Como registrar a área?`,`${n} ${u}²`,`Cada quadrado tem 1 ${u}². ${a} × ${b} = ${n} quadrados, ou ${n} ${u}².`,'Use uma unidade quadrada para a área.','',[`${n} ${u}`,`${n} ${u}³`,`${a+b} ${u}²`]);
});
N('Diferença entre área e perímetro','A área mede o que fica dentro. O perímetro mede a borda. O mesmo retângulo pode ter área e perímetro com números parecidos, mas usa unidades diferentes.','Dentro: c × l em u². Borda: 2 × (c + l) em u. c e l são os lados.',(a,b,c,d,o,p)=>{
 const x=a+4,y=b+1, area=x*y, per=2*(x+y), ask=d===1;
 return S(`O ${o} de ${p} mede ${x} cm por ${y} cm. Qual medida descreve ${ask?'a borda inteira':'toda a superfície coberta'}?`,`${ask?per:area} cm${ask?'':'²'}`,`Área: ${x} × ${y} = ${area} cm². Perímetro: 2 × (${x} + ${y}) = ${per} cm. Use a medida pedida.`,'A pergunta pede borda ou parte coberta?','',[`${ask?area:per} cm${ask?'²':''}`,`${ask?per:area} cm${ask?'²':''}`,`${x+y} cm`],V('grid',x,y));
});
M('Área do quadrado','square','grid');
P('Identificação do lado','Todos os lados do quadrado têm a mesma medida. Observe uma borda reta, de um vértice ao próximo. A diagonal liga vértices opostos.','Lado é a borda entre vértices vizinhos. A diagonal atravessa o quadrado.',[
['a distância do canto superior esquerdo ao superior direito','lado','diagonal','área','perímetro'],['a distância entre dois cantos opostos','diagonal','lado','área','perímetro'],['a volta completa pelos quatro lados','perímetro','lado','diagonal','área'],['a região que fica dentro dos quatro lados','área','lado','diagonal','perímetro']
],'Qual elemento ou medida do quadrado está indicado?');
const square=(title,explain,summary,inverse=false)=>N(title,explain,summary,(a,b,c,d,o,p)=>{
 const x=2+(a+b+(d===2?c:0))%16, area=x*x;
 return inverse
 ?S(`O ${o} quadrado de ${p} cobre ${area} cm². Qual é a medida de cada lado?`,x,`Procure um número que multiplicado por ele mesmo dê ${area}. ${x} × ${x} = ${area}, então o lado mede ${x} cm.`,'Experimente lados cujo produto com eles mesmos se aproxima da área.','cm',[area/2,area/4,x+1])
 :S(`Para montar o ${o}, ${p} usou um quadrado de lado ${x} cm${d===2?` e outro igual`:''}. Qual a área ${d===2?'total das duas peças':'da peça'}?`,area*(d===2?2:1),`${x} linhas de ${x} quadradinhos formam ${x} × ${x} = ${area} cm².${d===2?` Duas peças cobrem 2 × ${area} = ${2*area} cm².`:''}`,'Multiplique a medida do lado por ela mesma.','cm²',[4*x,2*x,area+1],V('grid',x,x));
});
square('Construção da fórmula do quadrado','Cada fileira tem tantos quadradinhos quanto o lado, e o número de fileiras é igual. Por isso multiplicamos o lado por ele mesmo.','A = l × l. A é a área e l é a medida de um lado.');
square('Cálculo da área do quadrado','Se o lado mede 5 cm, a malha tem 5 fileiras de 5 quadradinhos. A área é 25 cm².','Multiplique lado por lado e escreva a unidade ao quadrado.');
square('Descoberta do lado pela área','Se a área é 16 cm², procure um número que multiplicado por ele mesmo dê 16. Como 4 × 4 = 16, o lado mede 4 cm.','Busque l tal que l × l = A. O lado usa unidade de comprimento.',true);
M('Área do retângulo','rectangle','grid');
P('Comprimento e largura','Em uma malha, podemos chamar de comprimento a medida horizontal e de largura a vertical. Em um objeto, os nomes dependem de como ele foi orientado.','Quando o desenho indica comprimento horizontal, conte colunas. Para largura vertical, conte linhas.',[
['a medida da esquerda para a direita no desenho','comprimento horizontal','largura vertical','diagonal','perímetro'],['a medida de baixo para cima no desenho','largura vertical','comprimento horizontal','diagonal','perímetro'],['o segmento que liga cantos opostos no desenho','diagonal','comprimento horizontal','largura vertical','perímetro'],['a borda inteira no desenho','perímetro','comprimento horizontal','largura vertical','diagonal']
],'Que medida corresponde à descrição?');
const rectangle=(title,exp,summary,inverse)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+5, y=b+2, n=x*y;
 if(inverse) return S(`O ${o} retangular de ${p} cobre ${n} m² e seu comprimento mede ${x} m. Determine a largura.`,y,`${n} ÷ ${x} = ${y} m. Confira multiplicando ${x} × ${y} = ${n} m².`,'Qual fator falta no produto que dá a área?','m',[x,n-x,2*y+1]);
 const k=d===2?2:1;
 return S(`${p} preparou ${k} peça(s) para o ${o}. Cada uma mede ${x} cm de comprimento e ${y} cm de largura. Que área elas cobrem sem sobreposição?`,k*n,`Cada peça tem ${y} fileiras de ${x} quadrados: ${x} × ${y} = ${n} cm².${k===2?` Duas peças cobrem ${2*n} cm².`:''}`,'Multiplique a quantidade de linhas pela de colunas.','cm²',[2*(x+y),x+y,n*k+x],V('grid',x,y));
});
rectangle('Construção da fórmula do retângulo','Conte quantos quadradinhos há numa linha. Multiplique esse número pela quantidade de linhas iguais.','A = c × l. c é o comprimento, l é a largura e A é a área.');
rectangle('Cálculo da área do retângulo','A área de um retângulo de 7 m por 2 m é 7 × 2 = 14 m². Cada fileira tem 7 quadrados de 1 m de lado.','Use as duas dimensões na mesma unidade e multiplique.');
rectangle('Dimensão desconhecida','Divida a área pela medida conhecida. Se a área é 24 cm² e o comprimento é 8 cm, a largura é 24 ÷ 8 = 3 cm.','Dimensão desconhecida = área ÷ dimensão conhecida.',true);
M('Área do triângulo','triangle','triangle');
P('Base e altura','Escolha um lado como base. A altura é a distância do vértice oposto à reta da base e forma um ângulo reto com ela.','A altura faz 90° com a base escolhida. Um lado inclinado geralmente não mede a altura.',[
['segmento perpendicular da ponta oposta até a base','altura','base','perímetro','lado inclinado'],['lado escolhido como referência para medir a altura','base','altura','área','perímetro'],['linha inclinada da ponta à base sem fazer ângulo reto','lado inclinado','altura','perímetro','área'],['medida da volta inteira no triângulo','perímetro','altura','base','área']
],'Qual elemento ou medida corresponde ao cartão?');
const triangle=(title,exp,summary,kind)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=2*(a+2),y=b+2,k=(kind===2&&d===2?c:1),n=x*y/2;
 return S(`${p} recortou ${k} triângulo(s) para o ${o}, com ${x} cm de base e ${y} cm de altura ${kind===0?'ao cortar retângulos iguais na diagonal':'em cada peça'}. Qual a área ${k===1?'de um triângulo':'de todas as peças juntas'}?`,n*k,`O retângulo de referência tem área ${x} × ${y} = ${2*n} cm². Divida por 2 para obter ${n} cm² por triângulo.${k>1?` Para ${k} peças, ${n} × ${k} = ${n*k} cm².`:''}`,'Metade do retângulo que tem a mesma base e altura.','cm²',[2*n*k,x+y,2*(x+y)*k],{kind:'triangle',x,y,right:kind===0,unit:'cm'});
});
triangle('Triângulo e retângulo','Corte um retângulo por uma diagonal. Surgem dois triângulos retângulos iguais. Cada um cobre metade da área do retângulo.','Triângulo com a mesma base e altura cobre metade da área do retângulo.',0);
triangle('Aplicação da fórmula do triângulo','Multiplique a base pela altura perpendicular e divida por dois. Com base 8 cm e altura 3 cm, a área é 12 cm².','A = (b × h) ÷ 2. b é a base, h é a altura e 2 indica a metade.',1);
triangle('Situações-problema com triângulos','Uma bandeira triangular usa a base e a altura para calcular o tecido. Para várias bandeiras iguais, multiplique a área de uma pela quantidade.','Área total sem sobreposição = quantidade × área de uma peça.',2);
M('Área de figuras compostas','layers','compound');
P('Divisão de figuras em partes','Separe uma figura em peças que você já sabe medir. Um corte deve cobrir a figura toda sem criar sobreposição.','Divida sem sobrepor. Some apenas as regiões que pertencem à figura.',[
['uma figura em L formada por duas faixas retas','dois retângulos sem sobreposição','dois discos','um único triângulo','dois retângulos sobrepostos'],['uma casa desenhada como corpo retangular e telhado triangular','um retângulo e um triângulo','dois círculos','apenas uma diagonal','um único quadrado'],['um retângulo cortado por uma diagonal','dois triângulos','dois círculos','dois cubos','dois retângulos'],['dois quadrados reunidos por um lado de mesmo tamanho','dois quadrados justapostos','dois quadrados sobrepostos','uma esfera','um único círculo']
],'Como descrever uma divisão em partes conhecidas?');
const composite=(title,exp,summary,kind)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+6,y=b+5,w=c+1,h=2+(a%3), subtract=kind==='sub'||(kind==='both'&&d>0), n=x*y+(subtract?-1:1)*w*h;
 return S(`O projeto do ${o} de ${p} tem uma superfície de ${x} m por ${y} m. ${subtract?'Um recorte interno':'Um anexo sem sobreposição'} mede ${w} m por ${h} m. Qual área ${subtract?'sobra após o recorte':'a figura cobre ao juntar as partes'}?`,n,`Área principal: ${x} × ${y} = ${x*y} m². Área menor: ${w} × ${h} = ${w*h} m². ${x*y} ${subtract?'−':'+'} ${w*h} = ${n} m².`,'Decida se a peça menor é acrescentada ou retirada.','m²',[x*y-(subtract?-1:1)*w*h,x*y,(x+w)*(y+h)],{kind:'compound',x,y,w,h,subtract});
});
composite('Soma de áreas','Calcule a área de cada parte separadamente. Some os resultados quando as partes se juntam sem se cobrir.','Área total = área da primeira parte + área da segunda parte.','add');
composite('Subtração de áreas','Imagine uma janela recortada em uma placa. Calcule a área da placa inteira e retire a área da abertura.','Área restante = área inteira − área do recorte.','sub');
composite('Aplicações de figuras compostas','Uma sala em L pode ser separada em retângulos. Se houver um trecho que não receberá piso, retire a área desse trecho.','Junte por soma e retire por subtração, sempre na mesma unidade quadrada.','both');
M('Área total do cubo','box','cube');
P('Identificação das faces','O cubo tem seis faces quadradas iguais. Uma face é uma superfície plana, uma aresta é a linha onde duas faces se encontram e um vértice é um canto.','Cubo: 6 faces quadradas, 12 arestas, 8 vértices.',[
['superfícies quadradas externas de um cubo','6 faces','8 vértices','12 arestas','4 faces'],['linhas que unem duas faces do cubo','12 arestas','6 faces','8 vértices','4 diagonais'],['cantos do cubo','8 vértices','6 faces','12 arestas','4 vértices'],['formato de cada face de um cubo','quadrado','triângulo','círculo','pentágono']
],'Qual é a descrição correta?');
P('Planificação do cubo','Uma planificação mostra o sólido aberto. Seis quadrados conectados podem formar um cubo, desde que dobrem sem ficar por cima uns dos outros.','Uma rede válida tem seis quadrados iguais que se tornam as seis faces.',[
['quatro quadrados em linha, com um acima e outro abaixo do segundo','forma um cubo','faltam duas faces','forma um triângulo','as faces se sobrepõem'],['seis quadrados numa única linha reta','as faces se sobrepõem','forma um cubo','há apenas quatro faces','as faces são triângulos'],['cinco quadrados formando uma cruz','falta uma face','forma um cubo','sobram duas faces','as faces são círculos'],['quatro quadrados em linha, com um acima e outro abaixo do terceiro','forma um cubo','falta uma face','as faces se sobrepõem','forma uma esfera']
],'O que acontece ao dobrar essa configuração?');
const cube=(title,exp,summary,faces)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+1, n=x*x, k=faces?(d===2?5:6):1;
 return S(`A caixa cúbica que ${p} fez para o ${o} tem aresta ${x} cm. Qual área tem ${k===1?'uma de suas faces':k===5?'o exterior sem a tampa':'o exterior com tampa'}?`,k*n,`Uma face quadrada tem ${x} × ${x} = ${n} cm². Conte ${k} face(s): ${k} × ${n} = ${k*n} cm².`,'Ache a área de um quadrado e conte as faces pedidas.','cm²',[k*x,(k+1)*n,3*n],V('cube',x,x,x));
});
cube('Área de uma face do cubo','Cada face parece um quadrado visto de frente. Ele tem lado igual à aresta do cubo.','Área da face = a × a. a é a medida da aresta.',false);
cube('Área total do cubo','Calcule a área de uma face. Um cubo fechado tem seis faces iguais, então multiplique o resultado por 6.','A total = 6 × a × a. O 6 conta as faces e a é a aresta.',true);
M('Área total do paralelepípedo','layers','cuboid');
P('Comprimento, largura e altura','Uma caixa retangular tem três dimensões. A base usa comprimento e largura. A altura indica a distância da base até o topo.','Comprimento e largura formam a base. Altura liga base e topo perpendicularmente.',[
['distância vertical da base ao topo da caixa','altura','largura','área total','volume'],['medida da frente da base, da esquerda à direita','comprimento','altura','volume','perímetro total'],['medida da frente da base até o fundo','largura','altura','superfície','volume'],['duas medidas necessárias para calcular a área da base','comprimento e largura','somente altura','massa e volume','altura e área total']
],'Qual informação é descrita?');
P('As seis faces do paralelepípedo','Uma caixa fechada tem seis faces. Faces opostas são iguais. Imagine os pares frente e trás, esquerda e direita, base e tampa.','São três pares de faces opostas. Cada par tem duas faces de mesma área.',[
['face oposta à tampa','base','frente','lado direito','lado esquerdo'],['face oposta à frente','trás','base','tampa','lado esquerdo'],['face oposta ao lado direito','lado esquerdo','frente','tampa','base'],['quantidade de pares de faces opostas','3 pares','2 pares','4 pares','6 pares']
],'Qual é a resposta para uma caixa retangular fechada?');
P('Planificação da caixa retangular','Abra a caixa ao longo de algumas arestas e deixe as faces ligadas. As medidas das bordas que voltam a se encontrar precisam coincidir.','Uma caixa de dimensões c, l e h tem dois retângulos c × l, dois c × h e dois l × h.',[
['duas faces 6 × 3, duas 6 × 2 e duas 3 × 2','dimensões 6, 3 e 2','dimensões 6, 6 e 2','dimensões 3, 3 e 6','falta uma face'],['duas faces 4 × 5, duas 4 × 2 e duas 5 × 2','dimensões 4, 5 e 2','dimensões 4, 4 e 2','dimensões 5, 5 e 2','falta uma face'],['duas faces 8 × 4, duas 8 × 3 e só uma 4 × 3','falta uma face','dimensões 8, 3 e 3','dimensões 4, 4 e 3','há seis faces'],['duas faces 7 × 4, duas 7 × 6 e duas 4 × 6','dimensões 7, 4 e 6','dimensões 7, 7 e 6','dimensões 4, 4 e 7','falta uma face']
],'Considerando as seis peças necessárias, o que é possível concluir?');
const box=(title,exp,summary,total)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+10,y=b+4,z=c+1, n=2*(x*y+x*z+y*z), partial=[x*y,x*z,y*z][d], label=['base','frente','lateral direita'][d];
 return S(`A caixa do ${o} de ${p} tem ${x} cm de comprimento, ${y} cm de largura e ${z} cm de altura. Sua frente usa o comprimento. Qual é a área ${total?(d===2?'externa sem a tampa':'externa total da caixa fechada'):'de uma face: '+label}?`,total?n-(d===2?x*y:0):partial,`Base: ${x} × ${y} = ${x*y}. Frente: ${x} × ${z} = ${x*z}. Lateral: ${y} × ${z} = ${y*z}.${total?` Dobre a soma para obter ${n} cm².${d===2?` Retire a tampa: ${n} − ${x*y} = ${n-x*y} cm².`:''}`:` Pegue somente a área da ${label}: ${partial} cm².`}`,'Escolha as duas dimensões de cada face antes de multiplicar.','cm²',[x*y,x*z,y*z,n,x*y+x*z+y*z,n+x*y],V('cube',x,y,z));
});
box('Área de cada tipo de face','Na base, use comprimento e largura. Na frente, comprimento e altura. Na lateral, largura e altura.','Cada face tem área igual ao produto das duas dimensões que formam suas bordas.',false);
box('Cálculo da área total da caixa','Calcule os três tipos de face. Some essas áreas e multiplique por dois, pois cada tipo tem um par.','A total = 2 × (c × l + c × h + l × h). c, l e h são comprimento, largura e altura.',true);
