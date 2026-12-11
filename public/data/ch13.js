import {region,mission,concept,model,solved,choice,fmt} from './engine.js';
const C=concept, M=mission, S=solved;
const pick=(title,explain,summary,cases,prompt,reason)=>C(title,explain,summary,choice(cases,()=>prompt,reason));
const rect=(x,y)=>({kind:'rect',x,y});
const number=(title,explain,summary,fn)=>C(title,explain,summary,model(fn));
region('13','Reino das Medidas','Medidas de comprimento e perímetro','Meça caminhos, compare distâncias e descubra o contorno das figuras.','ruler','mint');
M('Conhecendo as unidades de comprimento','ruler','ruler');
pick('O que é comprimento','Comprimento mede a distância entre dois pontos. Encoste uma ponta da régua onde o objeto começa e observe a marca onde ele termina.','Comprimento responde “qual é a distância de uma ponta à outra?”.',[
['o caminho do portão à escola','distância','massa','capacidade','área'],['a altura de uma planta','comprimento vertical','massa','temperatura','quantidade de folhas'],['a largura de uma janela','comprimento horizontal','área do vidro','massa','volume'],['a extensão de um cordão esticado','comprimento','capacidade','massa','área'],['o vão entre duas paredes','distância','volume','área','massa'],['a profundidade de uma gaveta, da borda ao fundo','comprimento','capacidade','massa','tempo']
],'Qual grandeza ou dimensão está sendo descrita?',(_,v)=>`A medida vai de um ponto a outro. Por isso, a opção apropriada é ${v}.`);
pick('Instrumentos de medida','Uma régua é boa para objetos pequenos e retos. A fita métrica se curva. A trena alcança distâncias retas maiores.','Escolha um instrumento que alcance a medida e se ajuste ao formato.',[
['medir o comprimento de um lápis na carteira','régua escolar','fita que não tem marcas','balança digital','copo medidor'],['medir uma volta em torno da cintura','fita métrica flexível','régua rígida de 15 cm','trena rígida','copo medidor'],['medir 4 m de parede com uma única leitura','trena de 5 m','régua de 20 cm','fita de costura de 1,5 m','balança'],['traçar um segmento reto de 7 cm no caderno','régua escolar','fita flexível sem apoio','balança','termômetro'],['medir o contorno de uma garrafa','fita métrica flexível','régua rígida','balança','esquadro rígido']
],'Qual instrumento atende melhor ao objetivo?',(_,v)=>`Use ${v}, que tem alcance e formato adequados ao objeto.`);
number('Metro, centímetro e milímetro','O metro é a unidade de referência. Ele contém 100 centímetros. Cada centímetro tem 10 milímetros.','1 m = 100 cm = 1 000 mm. Cada centímetro contém 10 mm.',(a,b,c,d,o,p)=>{
  const mul=[10,100,1000][d], from=['cm','m','m'][d], to=['mm','cm','mm'][d], x=d===2?a+b/10:a;
  return S(`${p} mediu ${fmt(x)} ${from} de uma tira para preparar o ${o}. Qual medida deve registrar em ${to}?`,x*mul,`Cada ${from} vale ${mul} ${to}. Multiplique ${fmt(x)} × ${mul} = ${fmt(x*mul)} ${to}.`,'Conte quantas unidades menores cabem em uma unidade maior.',to,[x,x*mul/10,x*mul*10]);
});
number('Quilômetro e demais unidades','Para percursos longos usamos o quilômetro. A escala completa, da maior para a menor unidade, é km, hm, dam, m, dm, cm, mm.','1 km = 10 hm = 100 dam = 1 000 m. Cada casa da escala muda por um fator 10.',(a,b,c,d,o,p)=>{
 const f=[1000,100,10][d], u=['km','hm','dam'][d], x=d===2?a+b/10:a;
 return S(`A trilha que ${p} marcou no mapa até o ${o} tem ${fmt(x)} ${u}. Qual distância ela tem em metros?`,x*f,`Cada ${u} vale ${f} m. Portanto, ${fmt(x)} × ${f} = ${fmt(x*f)} m.`,'Na escada, desça em direção ao metro multiplicando por 10 em cada passo.','m',[x,x*f/10,x*f*10]);
});
M('Comparação de medidas','scale','ruler');
number('Medidas na mesma unidade','Se as duas medidas têm a mesma unidade, compare apenas os números. 8 cm é menor que 12 cm.','Compare os números quando as unidades já forem iguais.',(a,b,c,d,o,p)=>{
 const v=[a*10+b,a*10+c+10,a*10+b+c+20,a*10+b+c+30], i=d===0?0:d===1?3:2;
 return S(`${p} cortou quatro fitas para o ${o}: ${[v[1],v[3],v[0],v[2]].join(', ')} cm. Qual é ${['a menor medida','a maior medida','a segunda maior medida'][d]}?`,v[i],`Da menor para a maior: ${v.join(' < ')}. Na posição pedida temos ${v[i]} cm.`,'Coloque as quatro medidas do menor número para o maior.','cm',v);
});
number('Medidas em unidades diferentes','Antes de comparar, escreva tudo em uma unidade só. Por exemplo, 1 m vale 100 cm e é maior que 90 cm.','Converta, depois compare. 1 m = 100 cm.',(a,b,c,d,o,p)=>{
 const x=a*100, y=x+(b-5)*10;
 return S(`${p} separou uma fita de ${a} m e outra de ${y} cm para o ${o}. Em centímetros, quanto mede a fita ${d===1?'menor':'maior'}?`,d===1?Math.min(x,y):Math.max(x,y),`${a} m = ${x} cm. Compare ${x} e ${y} e selecione a medida ${d===1?'menor':'maior'}.`,'Multiplique os metros por 100 antes de comparar.','cm',[Math.min(x,y),Math.max(x,y),a+y,y+100,x+y]);
});
pick('Escolha da unidade adequada','Escolha uma unidade compatível com o tamanho. Uma espessura muito pequena cabe em milímetros e um trajeto entre cidades costuma ser registrado em quilômetros.','mm para espessuras pequenas, cm para objetos pequenos, m para ambientes e km para trajetos longos.',[
['a espessura da ponta de uma lapiseira','mm','cm','m','km'],['o comprimento de uma borracha escolar','cm','km','hm','dam'],['a largura de uma quadra de esportes','m','mm','km','mg'],['uma viagem entre capitais distantes','km','mm','cm','dm'],['o tamanho de um estojo escolar','cm','km','dam','hm'],['a altura de uma casa de dois andares','m','mm','km','mg']
],'Qual unidade é a mais prática para comunicar a medida a alguém?',(_,v)=>`A escala de ${v} é adequada para o tamanho descrito e evita valores difíceis de ler.`);
M('Transformação de unidades de comprimento','shuffle','stairs');
pick('Tabela de unidades de comprimento','Coloque as unidades nesta ordem: km, hm, dam, m, dm, cm, mm. Cada seta para a direita divide o tamanho da unidade por 10.','km → hm → dam → m → dm → cm → mm. O valor numérico multiplica por 10 para cada passo à direita.',[
['a casa logo à direita de m','dm','cm','dam','hm'],['a casa imediatamente antes de m','dam','dm','km','mm'],['duas casas à direita de m','cm','dm','mm','km'],['a unidade imediatamente antes de cm','dm','mm','m','dam'],['duas casas à esquerda de cm','m','mm','dm','dam'],['três casas à esquerda de m','km','dam','cm','hm']
],'Qual unidade ocupa essa posição na escada?',(_,v)=>`Siga os passos na ordem km, hm, dam, m, dm, cm, mm. A posição indicada é ${v}.`);
const convert=(title,from,to,mul)=>number(title,
 `Para transformar ${from} em ${to}, ${mul>1?'multiplique':'divida'} o valor por ${mul>1?mul:1/mul}. A distância continua a mesma. Só a unidade muda.`,
 `${mul>1?'Multiplique':'Divida'} por ${mul>1?mul:1/mul}: ${from} → ${to}.`,(a,b,c,d,o,p)=>{
 const x=mul>1?(d===0?a:a*2+b+(d===2?c/10:0)):(d===0?a*100:(a*100+b*10+c)* (d===1?1:10));
 const y=x*mul;
 return S(`${p} anotou ${fmt(x)} ${from} de material para o ${o}. Qual é a mesma medida em ${to}?`,y,`${fmt(x)} ${mul>1?'×':'÷'} ${mul>1?mul:1/mul} = ${fmt(y)} ${to}.`,`Use ${mul>1?'multiplicação':'divisão'} porque você está indo para uma unidade ${mul>1?'menor':'maior'}.`,to,[x,y/10,y*10],null,['A unidade mudou, então o número também precisa mudar.','Confira quantas casas há entre as duas unidades.','Você avançou uma casa decimal além do necessário.']);
});
convert('Transformações de unidades maiores em menores · m → cm','m','cm',100);
convert('Transformações de unidades menores em maiores · cm → m','cm','m',0.01);
number('Transformações com números decimais','Na escala de comprimento, multiplicar por 10, 100 ou 1 000 desloca a vírgula para a direita. Dividir desloca para a esquerda. Use zeros para completar as casas.','Multiplicar por 100 desloca duas casas para a direita. Dividir por 100 desloca duas para a esquerda.',(a,b,c,d,o,p)=>{
 const x=d===0?a+b/10:d===1?a+c/100:a+b/10+c/100, factor=d===0?10:d===1?100:1000;
 const u=['dm','cm','mm'][d];
 return S(`No projeto do ${o}, ${p} anotou ${fmt(x)} m. Qual é a medida em ${u}?`,x*factor,`Desloque a vírgula ${d+1} casa(s) para a direita: ${fmt(x)} × ${factor} = ${fmt(x*factor)} ${u}.`,'Conte as casas que separam as duas unidades.',u,[x*factor/10,x*factor*10,x]);
});
M('Conceito de perímetro','square','outline');
pick('Contorno de uma figura','Imagine passar o dedo pela borda de um desenho até voltar onde começou. Esse caminho fechado é o contorno.','Contorno é a borda completa. Perímetro é a medida dessa borda.',[
['colocar um cordão na borda de um cartaz','contorno do cartaz','superfície do cartaz','espessura do cartaz','centro do cartaz'],['dar uma volta completa na cerca de um jardim','contorno do jardim','chão do jardim','altura da árvore','área do jardim'],['contornar um quadro com uma moldura','contorno do quadro','parte pintada','altura da parede','superfície da moldura'],['dar uma volta completa pelo limite de uma quadra','contorno da quadra','superfície interna','diagonal da quadra','linha do meio'],['costurar a borda de uma bandeira','contorno da bandeira','área colorida','largura do tecido','centro da bandeira']
],'Qual parte do objeto acompanha esse caminho?',(_,v)=>`O caminho segue a borda do começo ao fim. Ele percorre o ${v}.`);
number('Soma das medidas dos lados','Some todos os lados do contorno, contando cada um uma vez. Em um triângulo de lados 3, 4 e 5 cm, o perímetro é 12 cm.','Perímetro = soma das medidas dos lados na mesma unidade.',(a,b,c,d,o,p)=>{
 const x=a+8,y=x+b,z=x+c;
 return S(`${p} vai colar fita nas três bordas de um ${o} triangular. Os lados medem ${x}, ${y} e ${z} cm. Quantos centímetros de fita serão usados?`,x+y+z,`Some cada borda uma vez: ${x} + ${y} + ${z} = ${x+y+z} cm.`,'Marque cada lado ao somá-lo.','cm',[x+y,3*x,x+y+2*z]);
});
number('Unidade de medida do perímetro','O perímetro mede comprimento. Use a unidade dos lados, como m ou cm. Quando os lados têm unidades diferentes, converta antes de somar.','Perímetro usa m, cm ou outra unidade de comprimento, sem expoente.',(a,b,c,d,o,p)=>{
 const y=a*100, z=b*10, unit=d===2?'m':'cm';
 const v=d===2?2*(y+z)/100:2*(y+z);
 return S(`Um ${o} retangular tem ${a} m de comprimento e ${z} cm de largura. ${p} quer indicar a volta toda. Qual registro usa o número e a unidade corretos em ${unit}?`,fmt(v)+` ${unit}`,`Em centímetros: 2 × (${y} + ${z}) = ${2*(y+z)} cm. ${unit==='m'?'Divida por 100 para obter '+fmt(v)+' m.':'A medida é de comprimento.'}`,'Antes de somar, escreva todos os comprimentos em uma unidade só.','',[`${fmt(v)} ${unit}²`,`${fmt(v)} ${unit}³`,`${fmt(v/2)} ${unit}`]);
});
M('Perímetro de figuras planas','triangle','outline');
number('Perímetro do quadrado','O quadrado tem quatro lados iguais. Se cada lado mede 3 cm, o contorno mede 3 + 3 + 3 + 3 = 12 cm.','P = 4 × l. P é o perímetro, l é o lado e 4 conta os lados.',(a,b,c,d,o,p)=>{
 const x=a+b;
 const bonus=d===2?c:0;
 return S(`${p} quer contornar ${d===2?`um ${o} quadrado cujo lado era ${x} cm e aumentou ${c} cm`:`um ${o} quadrado de lado ${x} cm`}. Qual o comprimento da volta inteira?`,4*(x+bonus),`${bonus?`O novo lado mede ${x} + ${c} = ${x+c} cm. `:''}Some quatro lados iguais: 4 × ${x+bonus} = ${4*(x+bonus)} cm.`,'Conte quatro lados, todos do mesmo tamanho.','cm',[(x+bonus)**2,2*(x+bonus),4*x],rect(x+bonus,x+bonus));
});
number('Perímetro do retângulo','Um retângulo tem dois lados compridos iguais e dois lados curtos iguais. A volta inteira conta dois de cada.','P = 2 × (c + l). c é o comprimento, l é a largura e 2 conta os pares.',(a,b,c,d,o,p)=>{
 const x=a+10,y=b+2,g=d===2?c:0;
 return S(`O ${o} retangular de ${p} mede ${x} m por ${y} m. ${g?`A volta inteira terá uma abertura sem fita de ${g} m. `:''}Quanto de fita cobre ${g?'o restante do contorno':'a volta inteira'}?`,2*(x+y)-g,`Dois comprimentos e duas larguras dão 2 × (${x} + ${y}) = ${2*(x+y)} m.${g?` Retire a abertura: ${2*(x+y)} − ${g} = ${2*(x+y)-g} m.`:''}`,'Some os quatro lados. Se houver abertura, retire-a uma vez.','m',[x+y,x*y,2*x+y],rect(x,y));
});
number('Perímetro do triângulo','Para medir a borda de um triângulo, some os três lados. Lados iguais também são contados separadamente.','P = a + b + c. As letras são as medidas dos três lados.',(a,b,c,d,o,p)=>{
 const x=a+8,y=d===0?x:x+b,z=x+c;
 return S(`A borda triangular do ${o} de ${p} mede ${x} cm, ${y} cm e ${z} cm. ${d===2?'Duas peças iguais receberão borda. ':''}Quanto mede ${d===2?'a soma dos dois contornos':'o contorno'}?`,(x+y+z)*(d===2?2:1),`Um contorno é ${x} + ${y} + ${z} = ${x+y+z} cm.${d===2?` Duas peças usam 2 × ${x+y+z} = ${2*(x+y+z)} cm.`:''}`,'Conte os três lados de cada peça.','cm',[x+y,3*x,2*(x+y)],{kind:'triangle-sides',x,y,z,unit:'cm'});
});
number('Perímetro de outros polígonos','Siga o contorno, listando cada lado. Se todos tiverem a mesma medida, multiplique a medida de um lado pela quantidade de lados.','Para n lados iguais de medida l, P = n × l. Nos demais casos, some os lados.',(a,b,c,d,o,p)=>{
 const n=5+(b%4), cut=d===2?2:0;
 return S(`No ${o} de ${p} há um polígono de ${n} lados. ${cut?`Dois lados medem ${a+c} cm cada e os outros ${n-2} medem ${a} cm cada.`:`Cada lado mede ${a} cm.`} Qual é seu perímetro?`,n*a+cut*c,`${cut?`${n-2} × ${a} + 2 × ${a+c}`:`${n} × ${a}`} = ${n*a+cut*c} cm.`,'Agrupe lados de mesma medida antes de somar.','cm',[n+a,(n-1)*a,n*a+(cut?c:10)],cut?null:{kind:'polygon',x:n,y:a,unit:'cm'});
});
number('Medidas desconhecidas pelo perímetro','Comece pelo perímetro total. Retire o comprimento dos lados conhecidos. O que sobra pertence aos lados desconhecidos.','Lado desconhecido = perímetro − soma dos outros lados, quando falta um lado.',(a,b,c,d,o,p)=>{
 const x=a+8,y=x+b,z=x+c,k=d===2?2:1,total=x+y+k*z;
 return S(`A moldura do ${o} de ${p} tem ${total} cm de perímetro. Dois lados medem ${x} e ${y} cm. ${k===2?'Os outros dois são iguais.':'Falta medir um lado.'} Quanto mede ${k===2?'cada lado restante':'esse lado'}?`,z,`Retire ${x} e ${y} de ${total}. Sobram ${k*z} cm.${k===2?` Divida a sobra entre 2 lados: ${k*z} ÷ 2 = ${z} cm.`:''}`,'Retire primeiro os lados já conhecidos. Depois veja quantos lados dividem a sobra.','cm',[total-x,total-y,x+y,k*z+1],k===1?{kind:'triangle-sides',x,y,z,unit:'cm',unknown:true}:null);
});
M('Situações-problema','flag','outline');
number('Cercamento de terrenos','Uma cerca acompanha a borda do terreno. Calcule o perímetro e retire a largura de portões que ficarão sem cerca.','Cerca = perímetro − aberturas sem cerca.',(a,b,c,d,o,p)=>{
 const x=a+16,y=b+10,g=d===0?0:c;
 return S(`${p} vai cercar o terreno retangular do ${o}, de ${x} m por ${y} m. ${g?`Um portão de ${g} m ficará sem cerca. `:''}Quantos metros de cerca são necessários?`,2*(x+y)-g,`A volta soma 2 × (${x} + ${y}) = ${2*(x+y)} m.${g?` Tire ${g} m para o portão. Restam ${2*(x+y)-g} m.`:''}`,'Calcule a volta inteira antes de descontar o portão.','m',[x+y,x*y,2*(x+y)+g],rect(x,y));
});
number('Contorno de ambientes','O rodapé cobre o encontro do piso com a parede. A medida segue os lados e pode excluir as portas.','Para rodapé, some as paredes e desconte os trechos sem rodapé.',(a,b,c,d,o,p)=>{
 const x=a+5,y=b+3,g=d===2?2:1,n=2*(x+y)-g;
 return S(`O salão do ${o} de ${p} mede ${x} m por ${y} m. Há ${g} porta(s) de 1 m sem rodapé. Quantos metros de rodapé cobrem as paredes restantes?`,n,`As paredes somam 2 × (${x} + ${y}) = ${2*(x+y)} m. Desconte ${g} m: sobram ${n} m.`,'Cada porta ocupa um metro da borda.','m',[2*(x+y),x*y,x+y],rect(x,y));
});
number('Distâncias e trajetos','Divida um trajeto em trechos. Some as distâncias que foram percorridas. Para ida e volta pelo mesmo caminho, conte cada trecho duas vezes.','Distância percorrida = soma dos comprimentos dos trechos, incluindo retornos.',(a,b,c,d,o,p)=>{
 const x=a*30,y=b*25,z=c*20,k=d===2?2:1;
 return S(`${p} caminhou ${x} m até a praça, ${y} m até o portão e ${z} m até o ${o}. ${k===2?'Depois voltou pelo mesmo caminho. ':''}Quantos metros andou no total?`,k*(x+y+z),`Na ida: ${x} + ${y} + ${z} = ${x+y+z} m.${k===2?` Ida e volta: 2 × ${x+y+z} = ${2*(x+y+z)} m.`:''}`,'Use só os trechos que o caminho realmente percorre.','m',[x+y,x+z,y+z]);
});
number('Conversões e perímetro em problemas','O mesmo problema pode trazer metros e centímetros. Converta tudo para a unidade pedida e só então calcule a volta inteira.','Converta as medidas dos lados antes de aplicar a fórmula do perímetro.',(a,b,c,d,o,p)=>{
 const y=b*10, v=2*(a*100+y), k=d===2?c:1;
 return S(`${p} tem ${k} peça(s) retangular(es) de ${a} m por ${y} cm para o ${o}. Quanto mede em centímetros a soma ${k===1?'de sua borda':'das bordas de todas as peças'}?`,k*v,`Troque ${a} m por ${a*100} cm. Uma borda tem 2 × (${a*100} + ${y}) = ${v} cm. Para ${k} peça(s), ${k} × ${v} = ${k*v} cm.`,'Converta metros em centímetros e conte dois de cada lado.','cm',[2*(a+y)*k,v/2,v*k+100]);
});
