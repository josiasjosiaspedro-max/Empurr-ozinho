// Textos autorais de apoio: contexto, explicação e exemplo curto de cada conceito.
// A ordem segue os IDs estáveis do catálogo; não modifica questões nem resultados.
const lessons = {
'13-1':[
'Imagine medir seu lápis. Comprimento é a distância entre as duas pontas. Coloque o zero da régua na primeira ponta e leia a marca da outra.|Se a outra ponta chega à marca 12, o lápis mede 12 cm. Se começar na marca 2 e terminar na 14, faça 14 − 2 = 12 cm.',
'Você usaria uma régua pequena para medir toda a sala? Cada instrumento serve melhor para um tipo de medida. A régua serve para objetos pequenos, a fita métrica contorna objetos e a trena mede distâncias maiores.|Para medir um caderno, escolha a régua. Para medir a cintura, escolha a fita flexível. Para medir uma parede de 4 m, escolha a trena.',
'Um metro é como uma régua grande. Ele pode ser dividido em 100 pedaços de 1 centímetro. Cada centímetro pode ser dividido em 10 milímetros.|Uma fita de 2 m mede 2 × 100 = 200 cm. Uma borracha de 4 cm mede 4 × 10 = 40 mm.',
'O quilômetro serve para medir caminhos longos, como a distância entre cidades. As unidades em ordem são km, hm, dam, m, dm, cm e mm. Cada unidade vale 10 da unidade seguinte.|Se você percorre 3 km, percorre 3 × 1.000 = 3.000 m. Um hectômetro (hm) vale 100 m e um decâmetro (dam) vale 10 m.'
],
'13-2':[
'Quando duas medidas usam a mesma unidade, basta comparar os números. A medida com número maior é a mais comprida.|Uma fita tem 18 cm e outra tem 25 cm. Como 25 é maior que 18, a segunda é mais comprida por 25 − 18 = 7 cm.',
'Não compare os números antes de conferir as unidades. Um metro é maior que um centímetro, então primeiro escreva as duas medidas na mesma unidade.|Compare 2 m e 150 cm. Transforme 2 m em 200 cm. Como 200 é maior que 150, a fita de 2 m é maior.',
'Escolha uma unidade que combine com o tamanho do objeto. Assim fica mais fácil entender e comunicar a medida.|A espessura de uma moeda pode ser medida em mm; um lápis, em cm; uma sala, em m; uma viagem, em km.'
],
'13-3':[
'Imagine uma escada com as unidades km, hm, dam, m, dm, cm e mm. Ao andar para a direita, contamos unidades menores e o número aumenta. Ao andar para a esquerda, o número diminui.|De m para cm são dois passos para a direita. Multiplique por 10 duas vezes: 3 m = 30 dm = 300 cm.',
'Para escrever uma medida grande em unidades menores, precisamos de mais pedacinhos. Por isso o número aumenta. Cada metro tem 100 centímetros.|Uma corda de 4 m tem 4 grupos de 100 cm: 4 × 100 = 400 cm.',
'Para trocar centímetros por metros, juntamos grupos de 100 centímetros. Assim, o número diminui, mas o tamanho do objeto não muda.|Uma corda de 250 cm mede 250 ÷ 100 = 2,5 m.',
'A vírgula separa a parte inteira da parte decimal. Ao multiplicar por 10, 100 ou 1.000, ela avança uma, duas ou três casas no número; ao dividir, ocorre o contrário.|2,35 m = 2,35 × 100 = 235 cm. Já 75 cm = 75 ÷ 100 = 0,75 m.'
],
'13-4':[
'Imagine passar o dedo ao redor de uma folha até voltar ao ponto de partida. Você percorreu o contorno, que é a borda da figura. A medida de toda essa volta é o perímetro.|Uma folha de 20 cm por 10 cm tem quatro lados. A volta mede 20 + 10 + 20 + 10 = 60 cm.',
'Para descobrir o perímetro de um polígono, dê uma volta imaginária pela figura e anote a medida de cada lado. Some todas as medidas, sem pular nem repetir lados.|Um triângulo tem lados de 3 cm, 4 cm e 5 cm. Some 3 + 4 + 5 = 12 cm.',
'Perímetro mede uma distância, não a parte de dentro da figura. Por isso usamos cm, m ou outra unidade de comprimento, sem o pequeno 2.|Se os lados de um quadrado medem 4 m, o perímetro é 4 + 4 + 4 + 4 = 16 m, e não 16 m².'
],
'13-5':[
'Um quadrado parece um azulejo: seus quatro lados têm a mesma medida. Para saber o comprimento da borda, some os quatro lados. Multiplicar por 4 é um jeito mais rápido de fazer essa soma.|Um azulejo tem lado de 5 cm. A volta é 5 + 5 + 5 + 5 = 20 cm. Também podemos fazer 4 × 5 = 20 cm.',
'Pense em uma quadra retangular. Os lados opostos têm a mesma medida. A volta completa tem dois comprimentos e duas larguras.|Uma quadra mede 18 m por 5 m. Some 18 + 5 + 18 + 5 = 46 m. Ou faça 2 × (18 + 5) = 46 m.',
'Imagine colocar uma fita ao redor de uma bandeirinha triangular. O perímetro é o comprimento da fita necessária para cobrir os três lados. Mesmo quando dois lados são iguais, conte os dois.|Os lados medem 6 cm, 5 cm e 4 cm. Some 6 + 5 = 11 e depois 11 + 4 = 15 cm. A fita precisa ter 15 cm.',
'Polígonos são figuras fechadas feitas de lados retos. Para calcular o perímetro, some todos os lados. Se todos têm a mesma medida, multiplique essa medida pela quantidade de lados.|Um hexágono tem 6 lados de 4 cm cada. Faça 6 × 4 = 24 cm. Se os lados forem diferentes, some um por um.',
'Se você conhece a volta inteira e falta a medida de apenas um lado, descubra quanto os outros lados somam. Subtraia esse total do perímetro.|Um triângulo tem perímetro de 30 cm. Dois lados medem 8 e 10 cm. Eles somam 18 cm. O terceiro mede 30 − 18 = 12 cm.'
],
'13-6':[
'Uma cerca fica ao redor do terreno, não no meio dele. Calcule a volta completa. Se uma abertura ficar sem cerca, retire sua largura.|Um terreno mede 10 m por 6 m. Perímetro: 10 + 6 + 10 + 6 = 32 m. Com um portão de 2 m, sobram 30 m de cerca.',
'O rodapé é aquela faixa na parte de baixo das paredes. Para calcular sua extensão, some as paredes e retire as portas que não receberão rodapé.|Um quarto de 4 m por 3 m tem 14 m de perímetro. Uma porta ocupa 1 m. São necessários 14 − 1 = 13 m de rodapé.',
'Uma caminhada pode ser dividida em trechos. Some as distâncias percorridas; se você voltar pelo mesmo caminho, conte também a volta.|Você anda 300 m até a praça e mais 200 m até a escola. São 500 m na ida. Voltando pelo mesmo caminho, percorre 1.000 m ao todo.',
'Antes de somar lados com unidades diferentes, transforme tudo para a mesma unidade. Não podemos somar metros e centímetros como se fossem iguais.|Um retângulo mede 2 m por 50 cm. Converta 2 m em 200 cm. A volta mede 200 + 50 + 200 + 50 = 500 cm.'
],
'14-1':[
'Imagine cobrir o chão da sala com tapetes. A parte do chão que os tapetes cobrem é a superfície. A medida dessa superfície é chamada de área.|Para pintar toda uma parede, precisamos descobrir sua área. Para colocar uma moldura ao redor dela, precisaríamos do perímetro.',
'Uma malha quadriculada tem quadradinhos iguais. Para descobrir a área de uma figura, conte os quadradinhos que ela ocupa. Quando as linhas são iguais, multiplique em vez de contar um por um.|Um desenho ocupa 3 linhas com 4 quadradinhos em cada uma. Faça 3 × 4 = 12 quadradinhos.',
'Um quadrado de 1 cm de lado cobre 1 centímetro quadrado, escrito cm². Se o lado medir 1 m, sua área é 1 m². O pequeno 2 indica unidade de área.|Um desenho cobre 8 quadradinhos de 1 cm de lado. A área é 8 cm², e não 8 cm.',
'Imagine um jardim com grama e uma cerca. A área mede o espaço coberto pela grama. O perímetro mede o comprimento da cerca ao redor.|Um jardim de 5 m por 3 m tem área 5 × 3 = 15 m². O perímetro é 5 + 3 + 5 + 3 = 16 m.'
],
'14-2':[
'Um quadrado tem quatro lados de mesmo comprimento. Cada lado liga dois cantos vizinhos. Uma diagonal liga dois cantos opostos e passa por dentro.|Em um quadrado de lado 4 cm, a medida de cada uma das quatro bordas é 4 cm. Não use a diagonal como lado.',
'Imagine um quadrado desenhado em papel quadriculado. O número de quadradinhos em cada linha é igual ao número de linhas. Multiplicar lado por lado conta todos os quadradinhos.|Com 4 linhas de 4 quadradinhos de 1 cm², temos 4 × 4 = 16 cm². Essa é a área do quadrado de lado 4 cm.',
'Para calcular a área de um quadrado, descubra quanto mede um lado e multiplique essa medida por ela mesma. Escreva o resultado em unidades quadradas.|Um canteiro quadrado tem lado de 6 m. A área é 6 × 6 = 36 m².',
'Quando conhecemos a área de um quadrado e queremos o lado, buscamos dois fatores iguais cujo produto seja a área. Não basta dividir a área por quatro: isso seria para o perímetro.|Se a área é 49 cm², pense em 7 × 7 = 49. Então cada lado mede 7 cm.'
],
'14-3':[
'Em um retângulo, comprimento e largura são as duas medidas dos lados que se encontram em um canto. Os nomes dependem da posição do desenho; o importante é usar as duas direções.|Uma folha mede 20 cm em uma direção e 10 cm na outra. Essas são as medidas que usamos para calcular sua área.',
'Imagine cobrir um retângulo com quadradinhos de 1 cm de lado. Conte quantos há em uma linha e quantas linhas existem. Multiplicar as duas medidas conta a superfície inteira.|Em 5 linhas de 7 quadradinhos, 7 × 5 = 35 quadradinhos. A área é 35 cm².',
'Para descobrir quanto espaço um retângulo ocupa, multiplique comprimento por largura. As duas medidas precisam estar na mesma unidade.|Um tapete mede 8 m por 3 m. Faça 8 × 3 = 24 m². Esse é o espaço coberto pelo tapete.',
'Se conhecemos a área e um lado do retângulo, falta descobrir o outro número da multiplicação. Para isso, divida a área pela medida conhecida.|Uma sala tem área de 24 m² e comprimento de 6 m. A largura é 24 ÷ 6 = 4 m. Confira: 6 × 4 = 24.'
],
'14-4':[
'Escolha um lado do triângulo para ser a base. A altura é a distância do canto oposto até a linha da base, formando um ângulo de 90°, como o canto de uma folha. Ela pode ficar dentro ou fora do triângulo.|Se a base mede 8 cm e o segmento perpendicular mede 5 cm, a altura é 5 cm. Não use um lado inclinado no lugar da altura.',
'Imagine um retângulo cortado pela diagonal. Ele vira dois triângulos retângulos iguais. Cada um tem metade da área do retângulo. Essa relação entre base e altura também vale para outros triângulos.|Um retângulo de base 6 cm e altura 4 cm tem área 24 cm². Um triângulo com essas mesmas medidas tem área 24 ÷ 2 = 12 cm².',
'Para calcular a área de um triângulo, primeiro multiplique a base pela altura que forma 90° com ela. Depois divida o resultado por 2, porque o triângulo tem metade da área de um retângulo com a mesma base e altura.|Uma bandeira triangular tem base 8 cm e altura 6 cm. 1) Faça 8 × 6 = 48. 2) Divida 48 por 2 = 24. A área é 24 cm².',
'Se uma situação pede várias peças triangulares iguais, descubra a área de uma peça primeiro. Depois multiplique pela quantidade, se elas não se sobrepõem.|Uma bandeirinha de base 10 cm e altura 6 cm tem área (10 × 6) ÷ 2 = 30 cm². Quatro bandeirinhas usam 4 × 30 = 120 cm².'
],
'14-5':[
'Nem toda figura tem formato conhecido. Imagine uma sala em L. Podemos desenhar uma linha para separá-la em dois retângulos, sem deixar partes de fora e sem contar a mesma parte duas vezes.|Se os dois retângulos têm áreas de 12 m² e 8 m², a sala inteira tem 12 + 8 = 20 m².',
'Quando uma figura é formada por partes que não se sobrepõem, calcule a área de cada parte e some os resultados. Isso funciona como juntar peças de um quebra-cabeça.|Um desenho tem um quadrado de lado 3 cm e um retângulo de 5 cm por 2 cm, unidos pela borda. Área total: 9 + 10 = 19 cm².',
'Às vezes é mais fácil imaginar a figura inteira e retirar um pedaço que não pertence a ela. É como pintar uma parede sem pintar a janela.|Uma parede tem 20 m² e a janela ocupa 3 m². Área a pintar: 20 − 3 = 17 m².',
'Leia o problema e descubra quais partes devem ser incluídas. Some as partes que serão cobertas e retire aquelas que ficarão de fora. Use a mesma unidade em todas.|Um pátio tem duas partes de 15 m² e 10 m², mas um canteiro de 4 m² ficará sem piso. Área a cobrir: 15 + 10 − 4 = 21 m².'
],
'14-6':[
'Imagine um dado. Cada uma de suas seis superfícies quadradas é uma face. As linhas onde duas faces se encontram são arestas, e os cantinhos são vértices.|Conte no dado: 6 faces, 12 arestas e 8 vértices.',
'Se abrirmos uma caixa em forma de cubo e espalharmos suas faces sobre a mesa, teremos uma planificação. Ela precisa dobrar novamente e formar as seis faces, sem sobreposição.|Imagine quatro quadrados em fila, com um quadrado acima e outro abaixo do segundo. Ao dobrar corretamente, essa rede forma um cubo.',
'Cada face de um cubo é um quadrado. Seu lado tem o mesmo comprimento da aresta do cubo. Para calcular a área de uma face, multiplique esse comprimento por ele mesmo.|Uma caixa cúbica tem aresta de 3 cm. Uma face tem área 3 × 3 = 9 cm².',
'Para cobrir todo um cubo fechado, precisamos cobrir suas seis faces iguais. Calcule a área de uma face e multiplique por 6.|Um cubo tem aresta 4 cm. Uma face tem área 4 × 4 = 16 cm². As seis faces têm área 6 × 16 = 96 cm².'
],
'14-7':[
'Imagine uma caixa de sapatos. O comprimento e a largura medem os lados da base. A altura mede a distância da base até a tampa.|Uma caixa mede 8 cm de comprimento, 5 cm de largura e 3 cm de altura. A base mede 8 por 5; da base ao topo são 3 cm.',
'Uma caixa retangular fechada tem seis faces. A frente é igual à parte de trás, as laterais são iguais entre si e o fundo é igual à tampa.|Numa caixa de 6 × 4 × 2 cm, há duas faces de 6 × 4, duas de 6 × 2 e duas de 4 × 2.',
'A planificação é a caixa aberta e estendida. Observe que as faces que se encontram ao fechar precisam ter bordas de mesma medida.|Abra mentalmente uma caixa de 5 × 3 × 2 cm: você verá dois retângulos 5 × 3, dois 5 × 2 e dois 3 × 2.',
'Cada face da caixa tem duas medidas. Multiplique somente as duas que pertencem àquela face. As faces opostas têm áreas iguais.|Para uma caixa de 5 × 3 × 2 cm: base 5 × 3 = 15 cm²; frente 5 × 2 = 10 cm²; lateral 3 × 2 = 6 cm².',
'Para descobrir quanto papel cobre uma caixa fechada, calcule as áreas da base, da frente e da lateral. Cada uma aparece duas vezes. Some e multiplique por 2.|Uma caixa de 5 × 3 × 2 cm tem áreas 15, 10 e 6 cm². A área total é 2 × (15 + 10 + 6) = 62 cm².'
],
'15-1':[
'Uma caixa, uma bola e um livro ocupam espaço. A medida desse espaço é o volume. Imagine quantos cubinhos iguais seriam necessários para preencher uma caixa.|Uma caixa preenchida por 8 cubinhos de 1 cm³ ocupa um volume de 8 cm³.',
'Quando há cubinhos empilhados, alguns ficam escondidos. Conte quantos existem em uma camada completa e multiplique pela quantidade de camadas iguais.|Uma camada tem 3 filas com 2 cubinhos: 3 × 2 = 6. Com 4 camadas, existem 6 × 4 = 24 cubinhos.',
'Um cubinho que mede 1 cm em cada uma de suas três direções tem volume de 1 centímetro cúbico, escrito cm³. O pequeno 3 indica unidade de volume.|Se uma caixa contém 12 cubinhos de 1 cm³, o volume é 12 cm³. Não confunda com cm², usado para área.'
],
'15-2':[
'Imagine um dado. As linhas retas entre duas faces são as arestas. Num cubo, todas as 12 arestas têm a mesma medida.|Se uma aresta do dado mede 2 cm, todas as outras também medem 2 cm. A aresta não é a superfície nem o cantinho.',
'Monte um quadrado com cubinhos e empilhe outras camadas iguais. Para formar um cubo, o número de cubinhos na largura, no comprimento e na altura deve ser o mesmo.|Uma base de 3 × 3 tem 9 cubinhos. Com 3 camadas iguais, temos 9 × 3 = 27 cubinhos.',
'O cubo tem três medidas iguais. Primeiro descubra a área da base multiplicando a aresta por ela mesma. Depois multiplique pela altura, que também é igual à aresta.|Se a aresta mede 2 cm, a base tem 2 × 2 = 4 cm². O volume é 4 × 2 = 8 cm³.',
'Para calcular o volume de um cubo, multiplique a medida da aresta três vezes. O resultado representa o espaço ocupado, em unidades cúbicas.|Uma caixa cúbica tem aresta 5 cm. Faça 5 × 5 = 25 e depois 25 × 5 = 125 cm³.'
],
'15-3':[
'Uma caixa de sapatos é um exemplo de bloco retangular. Ela tem comprimento, largura e altura. As duas primeiras medidas formam a base; a altura indica até onde a pilha cresce.|Uma caixa de 6 cm por 4 cm por 3 cm tem base de 6 × 4 e altura de 3 cm.',
'Imagine preencher uma caixa com blocos de brinquedo iguais. Conte os blocos de uma camada e depois multiplique pelo número de camadas. Assim você inclui os que não estão visíveis.|Uma camada com 4 filas de 3 cubinhos tem 12. Com 2 camadas, são 12 × 2 = 24 cubinhos.',
'Para calcular o volume de um bloco retangular, multiplique comprimento por largura para saber a área da base. Depois multiplique pela altura para incluir todas as camadas.|Uma caixa de 5 cm por 3 cm por 4 cm tem base 5 × 3 = 15 cm² e volume 15 × 4 = 60 cm³.',
'Antes de calcular, confira se comprimento, largura e altura estão na mesma unidade. Multiplique as três medidas e escreva o resultado em unidades cúbicas.|Um bloco mede 8 cm, 3 cm e 2 cm. Faça 8 × 3 = 24 e 24 × 2 = 48 cm³.'
],
'15-4':[
'A capacidade diz quanto cabe dentro de um recipiente quando ele está cheio. Mesmo vazia, uma garrafa mantém sua capacidade.|Uma garrafa de 2 L com apenas 500 mL de água continua tendo capacidade de 2 L.',
'O litro (L) é usado para medir a capacidade de garrafas, baldes e jarras. O mililitro (mL) é uma unidade menor: 1 litro tem 1.000 mililitros.|Uma garrafa de meio litro tem 500 mL. Duas garrafas de 500 mL juntas têm 1.000 mL, ou 1 L.',
'Para trocar litros por mililitros, multiplique por 1.000. Para trocar mililitros por litros, divida por 1.000. A quantidade de líquido continua igual.|3 L = 3 × 1.000 = 3.000 mL. Já 750 mL = 750 ÷ 1.000 = 0,75 L.',
'Para saber qual recipiente comporta mais líquido, escreva as capacidades na mesma unidade antes de comparar os números.|Uma jarra de 1,5 L tem 1.500 mL. Uma garrafa de 1.200 mL comporta 300 mL a menos.'
],
'15-5':[
'Volume é a medida do espaço que um objeto ocupa. Capacidade é a quantidade que cabe dentro dele. Uma caixa com paredes grossas pode ocupar bastante espaço, mas ter pouco espaço interno.|Uma garrafa pode ocupar um volume externo maior que 1 L e ter capacidade interna de 1 L. Para saber quanto cabe, considere o interior.',
'Um cubo de 1 dm de aresta tem volume de 1 dm³. Se esse for o espaço interno de um recipiente, nele cabe exatamente 1 litro.|Um recipiente com volume interno de 4 dm³ tem capacidade de 4 L.',
'Um cubinho de 1 cm de aresta ocupa 1 cm³. Um recipiente com esse espaço interno comporta 1 mL. Essa igualdade permite trocar volume interno por capacidade.|Se o interior de uma caixa tem 250 cm³, a capacidade é 250 mL.',
'Para descobrir quanto cabe numa caixa, use as medidas internas. Calcule o volume em cm³ e troque cada cm³ por 1 mL.|Uma caixa mede por dentro 10 × 5 × 4 cm. Volume interno: 200 cm³. Logo, cabem 200 mL.'
],
'15-6':[
'Massa mede a quantidade de matéria de um objeto. Objetos grandes nem sempre têm maior massa: uma caixa vazia pode ter menos massa que um pacote pequeno de arroz.|Um pacote de arroz pode ter massa de 1 kg; uma folha de papel, de poucos gramas.',
'A balança ajuda a medir a massa. Se você quer a massa de um alimento dentro de um pote, desconte a massa do pote vazio ou use a função de zerar.|Pote cheio: 650 g. Pote vazio: 150 g. Alimento: 650 − 150 = 500 g.',
'Usamos quilograma (kg) para massas maiores, grama (g) para massas menores e miligrama (mg) para quantidades muito pequenas. Cada kg tem 1.000 g e cada g tem 1.000 mg.|2 kg = 2.000 g. Uma porção de 3 g = 3.000 mg.',
'Para transformar quilogramas em gramas, multiplique por 1.000. Para transformar gramas em quilogramas, divida por 1.000. A massa do objeto não muda.|2,5 kg = 2.500 g. Já 500 g = 0,5 kg.',
'Não compare 2 kg e 900 g olhando apenas para os números 2 e 900. Primeiro coloque as duas massas na mesma unidade.|2 kg = 2.000 g. Como 2.000 é maior que 900, o pacote de 2 kg tem maior massa.'
],
'15-7':[
'As embalagens indicam quanto produto contêm. Para descobrir a quantidade total de embalagens iguais e cheias, multiplique a quantidade de uma pela quantidade de embalagens.|Se cada caixa de suco contém 200 mL, 5 caixas contêm 5 × 200 = 1.000 mL, ou 1 L.',
'Quando repetimos uma receita, precisamos repetir a quantidade de cada ingrediente. Multiplique cada quantidade pelo número de receitas.|Uma receita usa 250 g de farinha. Para duas receitas, use 2 × 250 = 500 g.',
'Nas compras, some as massas ou capacidades dos produtos escolhidos. Antes de somar, coloque todas as medidas na mesma unidade.|Você comprou 1 kg de arroz e 500 g de feijão. Como 1 kg = 1.000 g, a massa total é 1.500 g.',
'Para descobrir quanto ainda cabe em um recipiente, subtraia a quantidade que já está dentro de sua capacidade total.|Um balde comporta 10 L e já tem 6 L de água. Ainda cabem 10 − 6 = 4 L.',
'Volume, capacidade e massa não são a mesma coisa. Confira qual medida o problema pede. Podemos trocar cm³ por mL; para relacionar volume e massa, precisamos conhecer a substância ou uma relação fornecida.|Se o problema informa que 1 mL de água tem massa de 1 g, então 200 mL de água têm massa de 200 g. Não aplique essa relação a qualquer líquido.'
],
'16-1':[
'Quando jogamos um dado, sabemos que pode sair um número de 1 a 6, mas não sabemos qual sairá antes da jogada. Chamamos isso de experimento aleatório.|Lançar uma moeda é aleatório. Calcular 2 + 3 não é, porque o resultado sempre é 5.',
'Antes de calcular uma chance, pense em tudo que pode acontecer. A lista completa dos resultados possíveis também se chama espaço amostral.|Em uma moeda, os resultados possíveis são cara e coroa. Em um dado comum, são 1, 2, 3, 4, 5 e 6.',
'Imagine uma sacola com bolas iguais em tamanho e bem misturadas. Se houver mais bolas de uma cor, essa cor terá mais chance de sair em um sorteio justo.|Com 6 bolas azuis e 2 vermelhas, há maior chance de tirar azul. Vermelha ainda pode sair!'
],
'16-2':[
'Um evento é aquilo que estamos observando em uma experiência. Ele é certo quando acontece em todos os resultados possíveis.|Se um saco contém somente bolas verdes, tirar uma bola verde é um evento certo.',
'Um evento possível, mas não certo, pode acontecer ou não. Não temos como garantir o resultado antes da experiência.|Ao lançar um dado comum, sair 4 é possível, mas não certo: também podem sair outros números.',
'Um evento impossível não pode acontecer nas condições descritas. Nenhum resultado possível atende ao pedido.|Um dado comum tem números de 1 a 6. Sair 9 é impossível.',
'Para comparar chances, observe a parte favorável em relação ao total. Não basta contar os resultados desejados se os grupos têm tamanhos diferentes.|Na caixa A, 2 de 4 bolas são vermelhas. Na B, 2 de 10. A chance é maior na A: metade é vermelha.'
],
'16-3':[
'Resultados favoráveis são aqueles que atendem ao pedido. Se queremos tirar uma bola azul, todas as bolas azuis contam como favoráveis.|Um saco tem 3 bolas azuis e 5 verdes. Para tirar azul, existem 3 resultados favoráveis.',
'O total de resultados possíveis inclui todas as opções que podem sair. Num sorteio de uma bola, conte cada bola, mesmo que várias tenham a mesma cor.|Um saco tem 3 bolas azuis, 4 verdes e 2 amarelas. O total é 3 + 4 + 2 = 9 bolas.',
'Equiprovável significa que cada resultado elementar tem a mesma chance. Quando isso acontece, a probabilidade é a quantidade de resultados favoráveis dividida pelo total.|Um saco tem 3 bolas azuis entre 8 bolas igualmente prováveis. A chance de tirar azul é 3/8.',
'Uma moeda equilibrada tem duas faces com a mesma chance de sair: cara e coroa. Se lançarmos duas vezes, precisamos considerar a ordem.|Os quatro pares possíveis em dois lançamentos são cara-cara, cara-coroa, coroa-cara e coroa-coroa. Cada par tem chance de 1/4, se os lançamentos forem independentes.',
'Um dado comum equilibrado tem seis faces, todas com a mesma chance. Conte as faces que atendem ao pedido e divida por seis.|Para sair um número par, as faces favoráveis são 2, 4 e 6. São 3 de 6, ou 1/2.',
'Num sorteio justo, cada objeto tem a mesma chance. Conte todos os objetos e separe os que atendem ao pedido. Escreva a parte favorável sobre o total.|Uma caixa tem 10 fichas, das quais 4 são amarelas. A chance de sortear amarela é 4/10, ou 2/5.'
],
'16-4':[
'Coletar dados é reunir informações para responder a uma pergunta. Escolha uma pergunta clara e anote as respostas sem mudar o critério no meio da pesquisa.|Pergunte a 10 colegas qual fruta preferem. Registre uma resposta de cada colega e depois organize as respostas.',
'Quando temos muitas respostas, uma tabela ajuda a enxergar os dados. Coloque o nome de cada categoria em uma linha e a quantidade de respostas na coluna ao lado.|Se 4 colegas preferem banana e 6 preferem maçã, faça duas linhas: banana — 4; maçã — 6.',
'Frequência é quantas vezes uma resposta aparece. Basta contar todas as ocorrências daquela categoria.|As respostas foram azul, verde, azul, vermelho e azul. Azul aparece 3 vezes, então sua frequência é 3.',
'Primeiro leia o título da tabela. Depois observe o que cada coluna informa. Encontre a linha pedida e leia a quantidade na coluna correta.|Uma tabela de esportes mostra futebol — 12 e vôlei — 8. Futebol tem 12 votos e recebeu 12 − 8 = 4 votos a mais.'
],
'16-5':[
'O título de um gráfico funciona como o nome de uma história: ele informa o assunto dos dados. Um título claro ajuda a entender o que está sendo comparado.|Se um gráfico mostra os votos dos alunos em frutas, um título adequado seria Frutas preferidas da turma.',
'Os eixos são as linhas de referência do gráfico. Em um gráfico de colunas, geralmente o eixo de baixo mostra as categorias e o eixo vertical mostra os números. Leia os rótulos para confirmar.|Em um gráfico de frutas, as palavras banana e maçã ficam embaixo; o eixo vertical pode mostrar quantos votos cada fruta recebeu.',
'A escala mostra quanto vale cada intervalo entre as marcas do eixo. Nem sempre cada marca vale 1. Leia os números antes de contar os espaços.|Se as marcas são 0, 5, 10, 15 e 20, cada intervalo vale 5. Uma coluna na terceira marca depois de zero representa 15.',
'Compare as alturas das colunas ou os comprimentos das barras usando a mesma escala. Para descobrir quanto uma categoria supera outra, subtraia os valores.|Uma barra mostra 18 votos e outra 11. A diferença é 18 − 11 = 7 votos.',
'Um gráfico conta uma história com números. Leia o título, os rótulos e a escala. Depois localize as barras que respondem à pergunta.|Um gráfico de livros lidos mostra Ana — 5 e Bia — 3. Juntas leram 5 + 3 = 8 livros.'
],
'16-6':[
'Um gráfico de linhas mostra como um valor muda, muitas vezes ao longo do tempo. Cada ponto indica um valor em determinado momento. Leia os dois eixos para entender o ponto.|Se o ponto de terça-feira está na altura 20 em um gráfico de temperatura, a temperatura daquele dia foi 20 °C.',
'Quando a linha sobe da esquerda para a direita, o valor aumentou. Quando desce, diminuiu. Quando fica horizontal, o valor não mudou.|Se a temperatura foi 20 °C na segunda e 24 °C na terça, aumentou 4 °C. Se na quarta foi 24 °C, ficou estável.',
'Para comparar dois momentos em um gráfico, localize os dois pontos e leia seus valores na mesma escala. Não confie só na aparência da linha.|Se foram vendidos 12 pães na segunda e 18 na terça, terça teve 18 − 12 = 6 pães a mais.',
'Para medir a mudança entre dois momentos, subtraia o valor inicial do valor final. Um resultado positivo indica aumento e um negativo indica diminuição.|Um reservatório tinha 50 L e passou a ter 35 L. A variação é 35 − 50 = −15 L, ou seja, diminuiu 15 L.'
]};
export function teachingFor(concept) {
 if(concept.topicId==='15-3'){const q=concept.examples[0];return {explanation:concept.explain,example:q.steps.join(' ')};}
 if(concept.topicId==='14-5'){const examples=concept.examples;const q=examples[Number(concept.id.at(-1))===1?0:Number(concept.id.at(-1))===2?1:2];return {explanation:concept.explain,example:q.steps.join(' ')};}
 const parts=concept.id.split('-'), entry=lessons[parts.slice(0,2).join('-')]?.[Number(parts[2])-1];
 if(!entry) throw new Error('Explicação ausente: '+concept.id);
 const [explanation,example]=entry.split('|');
 return {explanation,example};
}
export const teachingCount=Object.values(lessons).reduce((n,items)=>n+items.length,0);

// Ilustrações ligadas ao exemplo autoral, nunca a uma questão aleatória.
const teachingVisuals={
  "13-4-1": {
    "kind": "rect",
    "x": 20,
    "y": 10,
    "unit": "cm"
  },
  "13-4-2": {
    "kind": "triangle-sides",
    "x": 5,
    "y": 3,
    "z": 4,
    "unit": "cm"
  },
  "13-4-3": {
    "kind": "rect",
    "x": 4,
    "y": 4,
    "unit": "m"
  },
  "13-5-1": {
    "kind": "rect",
    "x": 5,
    "y": 5,
    "unit": "cm"
  },
  "13-5-2": {
    "kind": "rect",
    "x": 18,
    "y": 5,
    "unit": "m"
  },
  "13-5-3": {
    "kind": "triangle-sides",
    "x": 6,
    "y": 5,
    "z": 4,
    "unit": "cm"
  },
  "13-5-4": {
    "kind": "polygon",
    "x": 6,
    "y": 4,
    "unit": "cm"
  },
  "13-5-5": {
    "kind": "triangle-sides",
    "x": 8,
    "y": 10,
    "z": 12,
    "unit": "cm",
    "unknown": true
  },
  "13-6-4": {
    "kind": "rect",
    "x": 200,
    "y": 50,
    "unit": "cm"
  },
  "14-1-2": {
    "kind": "grid",
    "x": 4,
    "y": 3
  },
  "14-1-3": {
    "kind": "grid",
    "x": 4,
    "y": 2
  },
  "14-1-4": {
    "kind": "rect",
    "x": 5,
    "y": 3,
    "unit": "m"
  },
  "14-2-1": {
    "kind": "rect",
    "x": 4,
    "y": 4,
    "unit": "cm"
  },
  "14-2-2": {
    "kind": "grid",
    "x": 4,
    "y": 4,
    "unit": "cm"
  },
  "14-2-3": {
    "kind": "rect",
    "x": 6,
    "y": 6,
    "unit": "m"
  },
  "14-2-4": {
    "kind": "grid",
    "x": 7,
    "y": 7,
    "unit": "cm"
  },
  "14-3-1": {
    "kind": "rect",
    "x": 20,
    "y": 10,
    "unit": "cm"
  },
  "14-3-2": {
    "kind": "grid",
    "x": 7,
    "y": 5,
    "unit": "cm"
  },
  "14-3-3": {
    "kind": "rect",
    "x": 8,
    "y": 3,
    "unit": "m"
  },
  "14-3-4": {
    "kind": "rect",
    "x": 6,
    "y": 4,
    "unit": "m"
  },
  "14-4-1": {
    "kind": "triangle",
    "x": 8,
    "y": 5,
    "unit": "cm"
  },
  "14-4-2": {
    "kind": "triangle",
    "x": 6,
    "y": 4,
    "right": true,
    "compare": true,
    "unit": "cm"
  },
  "14-4-3": {
    "kind": "triangle",
    "x": 8,
    "y": 6,
    "unit": "cm"
  },
  "14-4-4": {
    "kind": "triangle",
    "x": 10,
    "y": 6,
    "unit": "cm"
  },
  "14-6-3": {
    "kind": "rect",
    "x": 3,
    "y": 3,
    "unit": "cm"
  },
  "14-6-4": {
    "kind": "cube",
    "x": 4,
    "y": 4,
    "z": 4,
    "unit": "cm",
    "cells": false
  },
  "14-7-1": {
    "kind": "cube",
    "x": 8,
    "y": 5,
    "z": 3,
    "unit": "cm",
    "cells": false
  },
  "14-7-2": {
    "kind": "net",
    "x": 6,
    "y": 4,
    "z": 2
  },
  "14-7-3": {
    "kind": "net",
    "x": 5,
    "y": 3,
    "z": 2
  },
  "14-7-4": {
    "kind": "cube",
    "x": 5,
    "y": 3,
    "z": 2,
    "unit": "cm",
    "cells": false
  },
  "14-7-5": {
    "kind": "net",
    "x": 5,
    "y": 3,
    "z": 2
  },
  "15-1-2": {
    "kind": "cube",
    "x": 3,
    "y": 2,
    "z": 4
  },
  "15-2-1": {
    "kind": "cube",
    "x": 2,
    "y": 2,
    "z": 2,
    "cells": false,
    "unit": "cm"
  },
  "15-2-2": {
    "kind": "cube",
    "x": 3,
    "y": 3,
    "z": 3
  },
  "15-2-3": {
    "kind": "cube",
    "x": 2,
    "y": 2,
    "z": 2,
    "unit": "cm"
  },
  "15-2-4": {
    "kind": "cube",
    "x": 5,
    "y": 5,
    "z": 5,
    "unit": "cm"
  },
  "15-3-1": {
    "kind": "cube",
    "x": 6,
    "y": 4,
    "z": 3,
    "unit": "cm",
    "cells": false
  },
  "15-3-2": {
    "kind": "cube",
    "x": 4,
    "y": 3,
    "z": 2
  },
  "15-3-3": {
    "kind": "cube",
    "x": 5,
    "y": 3,
    "z": 4,
    "unit": "cm"
  },
  "15-3-4": {
    "kind": "cube",
    "x": 8,
    "y": 3,
    "z": 2,
    "unit": "cm"
  },
  "15-5-4": {
    "kind": "cube",
    "x": 10,
    "y": 5,
    "z": 4,
    "unit": "cm",
    "cells": false
  }
};
export const teachingVisualFor=c=>c.topicId==='15-3'?c.examples[0].visual:c.topicId==='14-5'?c.examples[Number(c.id.at(-1))===1?0:Number(c.id.at(-1))===2?1:2].visual:teachingVisuals[c.id]||null;
