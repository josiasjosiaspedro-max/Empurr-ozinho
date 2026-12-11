import {region,mission,concept,model,solved,choice} from './engine.js';
const M=mission,S=solved;
const N=(title,exp,summary,fn)=>concept(title,exp,summary,model(fn));
const P=(title,exp,summary,cases,q)=>concept(title,exp,summary,choice(cases,()=>q,(item,a)=>`${({'evento certo':'Esse evento ocorre em todos os resultados possíveis.','evento impossível':'Esse evento não ocorre em nenhum resultado possível.','evento possível mas não certo':'Esse evento ocorre em alguns resultados, mas não em todos.'})[a]||summary} No caso “${item}”, a resposta é “${a}”.`));
region('16','Universo das Probabilidades','Probabilidade e estatística','Teste a sorte, organize dados e investigue padrões nos gráficos.','chart','lav');
M('Conceitos iniciais de probabilidade','dice','dice');
P('Experimentos aleatórios','Antes de lançar um dado comum, sabemos quais números podem sair, mas não sabemos qual vai sair. Esse é um experimento aleatório.','Um experimento aleatório pode ter resultados diferentes e o resultado da próxima tentativa é incerto.',[
['lançar uma moeda equilibrada','aleatório','resultado sempre cara','resultado sempre coroa','não tem resultados possíveis'],['somar 2 + 3','resultado determinado','aleatório','resultado depende de sorteio','resultado impossível'],['sortear uma entre bolas vermelhas e azuis sem olhar','aleatório','resultado sempre vermelho','resultado sempre azul','resultado determinado'],['ler o número de uma etiqueta fixa','resultado determinado','aleatório','depende do lançamento de dado','resultado impossível']
],'Como classificar esse procedimento?');
P('Resultados possíveis','Liste tudo que pode acontecer em uma tentativa. Ao lançar um dado comum de seis faces, os resultados possíveis são 1, 2, 3, 4, 5 e 6.','Resultados possíveis formam a lista completa de saídas que podem ocorrer.',[
['lançar uma moeda, ignorando a possibilidade de cair de pé','cara ou coroa','cara ou 6','1 a 6','só cara'],['lançar um dado comum numerado de 1 a 6','1, 2, 3, 4, 5, 6','0, 1, 2, 3, 4, 5','1, 2, 3, 4, 5, 6, 7','apenas pares'],['tirar uma bola de uma caixa com bolas amarelas e verdes e anotar a cor','amarela ou verde','azul ou verde','apenas amarela','vermelha ou amarela'],['girar uma roleta com setores A, B e C','A, B ou C','A e B somente','A, B, C e D','somente C']
],'Qual é a lista completa de resultados possíveis?');
N('Chance de ocorrência','Quanto mais resultados de um tipo houver entre resultados igualmente prováveis, maior é a chance do evento. Imagine um saco com mais bolas azuis do que verdes.','Com resultados equiprováveis, mais resultados favoráveis entre o mesmo total significa maior chance.',(a,b,c,d,o,p)=>{
 const x=a+10,y=b+3,z=c+1, n=x+y+z, ask=d===2;
 return S(`Para a brincadeira do ${o}, ${p} misturou ${x} bolas azuis, ${y} verdes e ${z} amarelas do mesmo tamanho. ${ask?'Quer aumentar a chance de sair azul. Qual mudança funciona?':'Qual cor tem maior chance de sair num sorteio sem olhar?'}`,ask?'Adicionar uma bola azul':'Azul',`Há ${x}, ${y} e ${z} bolas dessas cores. Azul é ${x} de ${n}. ${ask?'Uma bola azul a mais eleva essa parte do total.':'É a maior parte entre as três cores.'}`,'Compare as quantidades por cor, com as bolas misturadas.','',ask?['Retirar uma bola azul','Adicionar uma bola verde','Adicionar uma bola amarela']:['Verde','Amarela','Todas têm a mesma chance'],{kind:'bag',x,y,z});
});
M('Classificação de eventos','target','wheel');
const eventCases=[
['tirar uma bola vermelha de um saco só com bolas vermelhas','evento certo','evento possível mas não certo','evento impossível','resultado sem cor'],
['tirar uma bola verde de um saco só com bolas vermelhas','evento impossível','evento certo','evento possível mas não certo','resultado sem cor'],
['tirar uma bola azul de um saco com bolas vermelhas e azuis','evento possível mas não certo','evento certo','evento impossível','resultado garantido'],
['tirar um número menor que 7 em um dado comum de 1 a 6','evento certo','evento impossível','evento possível mas não certo','resultado sem número'],
['tirar o número 8 em um dado comum de 1 a 6','evento impossível','evento certo','evento possível mas não certo','resultado sem número'],
['tirar 5 em um dado comum de 1 a 6','evento possível mas não certo','evento impossível','evento certo','resultado garantido']
];
P('Evento certo','Se o evento acontece com qualquer resultado do experimento, ele é certo.','Evento certo: acontece em todos os resultados possíveis.',eventCases,'Como classificar o evento?');
P('Evento possível','Chamamos aqui de possível, mas não certo, um evento que pode acontecer e também pode falhar. Tirar 5 num dado comum é um exemplo.','Possível mas não certo: ocorre em alguns resultados, mas não em todos.',eventCases,'Qual classificação corresponde à chance desse evento?');
P('Evento impossível','Se nenhum resultado pode fazer o evento acontecer, ele é impossível. Num dado de 1 a 6, sair 8 é impossível.','Evento impossível: não ocorre em nenhum dos resultados possíveis.',eventCases,'Que tipo de evento é esse?');
N('Comparação de chances','Para comparar chances em sorteios de tamanhos diferentes, compare as frações. Com o mesmo número de bolas boas, prefira o saco com menos bolas no total.','Compare partes do total, e não só a quantidade de resultados favoráveis.',(a,b,c,d,o,p)=>{
 const x=a+2, y=x+b+2,z=y+c;
 return S(`No jogo do ${o}, ${p} tem três caixas. A tem ${x} fichas premiadas em ${y}, B tem ${x} em ${z} e C tem ${x} em ${z+4}. Em qual a chance de prêmio é ${d===1?'menor':'maior'}?`,d===1?'Caixa C':'Caixa A',`Todas têm ${x} fichas premiadas. Comparando ${x}/${y}, ${x}/${z} e ${x}/${z+4}, quanto menor o total, maior a parte premiada.`,'Os numeradores são iguais. Compare os totais.','',['Caixa A','Caixa B','Caixa C','As três são iguais']);
});
M('Cálculo de probabilidades simples','dice','dice');
const bags=(title,exp,summary,mode)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+1,y=b+1,z=c+1,total=x+y+z,k=d===2?x+z:x;
 const q=['quantas bolas favorecem o evento','quantos resultados elementares são possíveis','qual fração descreve a chance','qual fração representa tirar uma bola favorável'][mode];
 const ans=[k,total,`${k}/${total}`,`${k}/${total}`][mode];
 return S(`${p} preparou o jogo do ${o} com ${x} bolas azuis, ${y} verdes e ${z} amarelas. Cada bola tem a mesma chance. Para tirar ${d===2?'uma azul ou uma amarela':'uma azul'}, ${q}?`,ans,`Favoráveis: ${x}${d===2?` + ${z} = ${k}`:''}. Total: ${x} + ${y} + ${z} = ${total}.${mode>=2?` A chance é ${k}/${total}.`:''}`,'Conte as bolas favoráveis e identifique se a pergunta pede o total ou uma fração.','',mode>=2?[`${y}/${total}`,`${k}/${total+1}`,`${total}/${k}`,`${k}/${total+2}`]:[x,y,z,k,total,k+y,total+1],{kind:'bag',x,y,z});
});
bags('Resultados favoráveis','Um resultado é favorável quando atende ao pedido. Para tirar uma bola azul, cada bola azul é um resultado favorável.','Conte apenas os resultados que atendem ao evento.',0);
bags('Total de resultados possíveis','Num sorteio de uma bola, cada bola é um resultado elementar, mesmo quando duas são da mesma cor.','Some as quantidades de todas as cores para achar o total.',1);
bags('Experimentos equiprováveis','Se cada resultado elementar tem a mesma chance, divida a quantidade favorável pela quantidade total.','P = f ÷ t. f é a quantidade favorável e t é a quantidade total, com chances iguais.',2);
P('Experimentos com moedas','Uma moeda equilibrada tem duas faces. Cada lançamento tem duas saídas com a mesma chance. Num par de lançamentos, liste os resultados em ordem.','Uma moeda: cara ou coroa, cada uma com chance de 1/2. Duas moedas: quatro pares equiprováveis.',[
['sair cara em um lançamento de moeda equilibrada','1/2','1/3','1/4','1'],['sair coroa em um lançamento de moeda equilibrada','1/2','1/3','1/4','0'],['sair cara nos dois lançamentos independentes','1/4','1/2','3/4','1'],['sair exatamente uma cara em dois lançamentos independentes','2/4','1/4','3/4','4/4']
],'Qual fração representa a chance? Considere moedas equilibradas.');
P('Experimentos com dados','Um dado comum equilibrado tem seis faces numeradas de 1 a 6. Liste as faces que satisfazem o pedido e compare com o total de seis.','P de um evento no dado comum = faces favoráveis ÷ 6.',[
['sair número maior que 4','2/6','1/6','3/6','4/6'],['sair número par','3/6','2/6','4/6','6/6'],['sair número menor que 5','4/6','1/6','2/6','5/6'],['sair o número 2','1/6','2/6','3/6','5/6'],['sair 1 ou 6','2/6','1/6','3/6','5/6'],['sair número maior do que 2 e menor do que 6','3/6','2/6','4/6','5/6']
],'Qual é a probabilidade no lançamento de um dado comum equilibrado?');
bags('Sorteios de objetos','Conte todos os objetos da coleção. Conte separados os que têm a propriedade procurada. Faça a fração favoráveis sobre total.','Um sorteio justo usa uma chance igual para cada objeto. Divida favoráveis pelo total.',3);
M('Organização de dados e tabelas','table','table');
P('Coleta de dados','Comece com uma pergunta clara. Escolha quem responderá e registre cada resposta do mesmo jeito.','Coletar dados é reunir informações sobre uma pergunta definida.',[
['descobrir a fruta preferida dos alunos da turma','perguntar a todos da turma e anotar suas respostas','escolher a fruta que o pesquisador prefere','medir a altura dos alunos','contar só as respostas do pesquisador'],['descobrir como a turma vai à escola','perguntar o meio de transporte de cada aluno','perguntar a cor da mochila','supor que todos caminham','contar apenas os alunos de ônibus'],['descobrir quantos livros cada colega leu no mês','registrar a quantidade informada por cada colega','anotar apenas o título favorito','medir cada livro com régua','inventar uma média'],['descobrir qual parte do pátio é mais usada','observar as áreas no mesmo intervalo e contar usos','observar somente a área favorita','medir a cor do piso','escolher ao acaso']
],'Qual plano coleta os dados adequados?');
const table=(title,exp,summary,kind)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+11,y=b+2,z=c+1, values=[x,y,z],labels=['maçã','banana','pera'], visual={kind,values,labels,title:'Frutas escolhidas',axis:'Votos'};
 const m=d===2?'diff':d===1?'total':'value', result=m==='diff'?x-y:m==='total'?x+y+z:x;
 return S(`Na pesquisa para o ${o}, ${p} registrou os votos de fruta: maçã ${x}, banana ${y}, pera ${z}. ${m==='diff'?'Quantos votos a maçã recebeu a mais que a banana?':m==='total'?'Quantas pessoas votaram, com um voto cada?':'Qual foi a frequência da maçã?'}`,result,`${m==='diff'?`Subtraia: ${x} − ${y} = ${result}`:m==='total'?`Some as frequências: ${x} + ${y} + ${z} = ${result}`:`Na linha da maçã, a frequência é ${x}`}. Cada voto foi contado uma vez.`,'Leia o valor junto ao rótulo da categoria e veja se a questão pede soma ou diferença.','votos',[x,y,z,x+y,x+z,result+1],visual);
});
table('Organização de informações','Separe as respostas em categorias, uma por linha. Junto a cada nome, escreva quantas respostas pertencem àquela categoria.','Tabela simples: uma coluna de categorias e outra de quantidades.','table');
table('Frequência','Frequência é o número de vezes que uma resposta aparece. Se 9 pessoas escolheram maçã, a frequência da resposta maçã é 9.','Frequência absoluta = contagem de ocorrências de uma categoria.','table');
table('Leitura e interpretação de tabelas','Leia o título e o nome das colunas. Depois encontre a linha da categoria pedida. Combine os valores apenas se a pergunta pedir.','Cruze a linha da categoria com a coluna da quantidade.','table');
M('Gráficos de barras e colunas','chart','bars');
P('Título de gráficos','O título diz o que os dados representam. Um bom título identifica o assunto e, quando ajuda, o grupo ou o período.','O título resume os dados apresentados.',[
['votos da turma do 6º ano por fruta','Frutas preferidas do 6º ano','Temperaturas de julho','Quantidade de livros na escola','Altura das árvores'],['quantidade de livros lidos por mês','Livros lidos por mês','Capacidade das garrafas','Frutas preferidas do 6º ano','Cores dos livros'],['comparação das massas de três embalagens','Massa das embalagens','Cores das embalagens','Distâncias na cidade','Dias do mês'],['total de bicicletas por bairro','Bicicletas por bairro','Tamanho das quadras','Bairros mais antigos','Altura das bicicletas']
],'Qual título descreve os dados com mais precisão?');
P('Eixos em gráficos de colunas','Num gráfico de colunas simples, o eixo horizontal normalmente mostra categorias. O vertical mostra quantidades. Confira os rótulos, pois num gráfico de barras horizontais a posição pode ser invertida.','Eixo e rótulo indicam o que cada direção representa.',[
['em um gráfico vertical, as frutas aparecem na base das colunas','eixo horizontal indica categorias','eixo vertical indica categorias','eixo horizontal mede massa','os rótulos mostram meses'],['num gráfico vertical de votos, a escala sobe de 0 até 20','eixo vertical indica a quantidade de votos','eixo horizontal indica a quantidade de votos','o eixo vertical indica frutas','a escala indica meses'],['num gráfico horizontal de livros, os números crescem para a direita','eixo horizontal indica quantidades','eixo horizontal indica apenas cores','eixo vertical indica quantidades','o eixo horizontal não tem escala'],['em um gráfico vertical, os bairros ficam escritos sob as colunas','eixo horizontal indica bairros','eixo vertical indica bairros','eixo vertical indica massas','os bairros são a escala numérica']
],'Qual interpretação dos eixos é correta?');
N('Escala de um gráfico','Escala é o passo entre marcas igualmente espaçadas. Se as marcas são 0, 5, 10 e 15, cada intervalo vale 5.','Valor após n intervalos desde zero = n × passo da escala.',(a,b,c,d,o,p)=>{
 const step=b+1,k=d===2?c+3:c+1, value=step*k;
 return S(`No gráfico de votos do ${o} feito por ${p}, as marcas são 0, ${step}, ${2*step}, ${3*step} e continuam no mesmo passo. Quanto vale uma coluna de ${k} intervalos a partir de zero?`,value,`Cada intervalo acrescenta ${step}. Faça ${k} × ${step} = ${value} votos.`,'Descubra o passo entre duas marcas consecutivas.','votos',[k,value+step,value-step],{kind:'bars',values:[value,step*(k-1),step*(k+1)],labels:['A','B','C'],step,title:'Votos por grupo'});
});
table('Comparação de valores em gráficos','Se as barras começam em zero e usam a mesma escala, a maior representa o maior valor. Para saber a diferença, subtraia os valores lidos.','Compare alturas ou comprimentos na mesma escala. Diferença = maior − menor.','bars');
table('Interpretação de informações em gráficos','Leia título, rótulos e escala. Ache as colunas pedidas e transforme o desenho em uma conclusão com números.','Interprete os valores usando o contexto e as unidades do gráfico.','bars');
M('Gráficos de linhas','trend','line');
P('Elementos do gráfico de linhas','Os pontos mostram pares de valores. Geralmente, no eixo horizontal fica o período, e no vertical a quantidade. As linhas ligam pontos vizinhos.','Para ler um ponto, confira seus dois eixos e a escala.',[
['ponto acima de terça-feira na altura de 12 livros','12 livros na terça-feira','terça-feira no mês 12','12 leitores na segunda-feira','12 livros na quarta-feira'],['eixo horizontal mostra janeiro, fevereiro e março','eixo horizontal mostra períodos','eixo horizontal mostra massas','eixo vertical mostra meses','o título é a escala'],['ponto na posição do dia 4 e na altura de 20 visitantes','20 visitantes no dia 4','4 visitantes no dia 20','20 visitantes no dia 5','4 visitantes no dia 4'],['segmento que liga dois pontos de dias seguidos','trecho entre duas observações','novo eixo horizontal','título do gráfico','escala vertical isolada']
],'O que o elemento indica?');
const line=(title,exp,summary,mode)=>N(title,exp,summary,(a,b,c,d,o,p)=>{
 const x=a+5,y=x+b,z=y-c,w=z+b+c;
 const question=mode===0?'Em qual intervalo a quantidade caiu?':mode===1?'Qual foi a maior quantidade registrada?':d===2?'Qual foi a variação do primeiro ao último dia?':'De quanto foi a redução entre terça e quarta?';
 const ans=mode===0?'terça a quarta':mode===1?w:d===2?w-x:y-z;
 const opts=mode===0?['segunda a terça','quarta a quinta','não houve queda']:mode===1?[x,y,z,w+1]:[x,y,z,w,c,b+c,w-x+1];
 return S(`${p} acompanhou as visitas ao ${o}: segunda ${x}, terça ${y}, quarta ${z}, quinta ${w}. ${question}`,ans,`A sequência é ${x} → ${y} → ${z} → ${w}. ${mode===0?`O valor caiu de ${y} para ${z} entre terça e quarta.`:mode===1?`O maior ponto é ${w} visitas na quinta.`:d===2?`Compare as pontas: ${w} − ${x} = ${w-x} visitas.`:`A redução foi ${y} − ${z} = ${y-z} visitas.`}`,'Leia os pontos em ordem e confira os valores no eixo vertical.',mode===0?'':'visitas',opts,{kind:'line',values:[x,y,z,w],labels:['Seg','Ter','Qua','Qui'],axis:'Visitas',title:'Visitas ao longo da semana'});
});
line('Crescimento e diminuição','Se o ponto seguinte é mais alto, o valor cresceu. Se é mais baixo, diminuiu. Pontos na mesma altura indicam que o valor ficou igual.','Subida é aumento. Descida é redução. Trecho horizontal indica estabilidade.',0);
line('Comparação de valores em linhas','Para comparar dois dias, leia a altura de cada ponto usando a escala. O ponto mais alto mostra a maior quantidade.','Leia os valores no mesmo eixo antes de comparar.',1);
line('Mudanças ao longo do tempo','Veja como o valor passou de um ponto para outro. Para medir uma mudança, subtraia o valor inicial do final.','Variação = valor final − valor inicial. Resultado negativo indica queda.',2);
