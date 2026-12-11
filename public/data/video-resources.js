// Fontes externas: referências existentes e aulas públicas de canais educacionais.
const sources={
 retangulo:['Área do Retângulo','W3pE970YBrE','Professora Ângela · indicação da rede municipal do Recife'],
 quadrado:['Área do quadrado','FBzhiZ4INpc','Professora Ângela · indicação da rede municipal do Recife'],
 dados6:['Leitura e interpretação de tabelas e gráficos','Vy_U4kvEaZA','EDUCA-PE · 6º ano'],
 grandezas6:['Exemplos de medidas de área, capacidade e volume','9mJ7Y2HTbFQ','CEADI Anápolis · 6º ano'],
 comprimento:['Unidades de Medida de Comprimento','0ZjyjlHddik','Portal da Matemática OBMEP'],
 conversao:['Exercícios sobre Unidades de Medida de Comprimento 1','tul26lcecr4','Portal da Matemática OBMEP'],
 perimetro:['Perímetro de figuras planas','Qw6eM4lbjN4','MultiRio · 6º ano'],
 area:['Unidades de Medida de Área','2tj05D6ecEc','Portal da Matemática OBMEP'],
 areaTreino:['Exercícios de Medidas de Área 1','DkFtMUt-TbI','Portal da Matemática OBMEP'],
 triangulo:['Áreas de Paralelogramos e Triângulos','gAkqYcptV2Y','Portal da Matemática OBMEP'],
 planificacao:['Introdução à Geometria Espacial – Sólidos Geométricos e Planificação','K4ErqN8fMSU','Matemática Rio'],
 areaCaixa:['Paralelepípedos – exercícios de volume, área e diagonal','zX4FLnVWNPo','Waldemática · aula complementar'],
 volume:['Paralelepípedo retângulo e seu volume','yngmQHSCulE','Portal da Matemática OBMEP'],
 volumeCubo:['Geometria Espacial: Volume do prisma, cubo, paralelepípedo, cilindro, pirâmide, cone e esfera','rtdk7K8Won8','Matemática do Aluno'],
 capacidade:['Unidades de capacidade e conversões','c5QCQrEbCqI','Portal da Matemática OBMEP'],
 volumeCapacidade:['Volume e Capacidade (m³, dm³ e cm³)','svqRlz0VYEA','YouTube · aula de Matemática'],
 massa:['Comparando Medidas de Capacidade e Massa','7FKPSolBhC0','Portal Conexão Escola · SME Goiânia'],
 probabilidade:['Fração como probabilidade','st1NMfGJfNM','Portal da Matemática OBMEP'],
 evento:['O que é um evento certo?','iBWJMOggOQU','Estudando Matemática'],
 estatistica:['Aula 01: Estatística Básica, um começo','EBvryp2QAPk','Portal da Matemática OBMEP'],
 barras:['Introdução à Análise de Gráficos','FZNb4c-aHrU','Portal da Matemática OBMEP'],
 linhas:['Gráficos de Linha; Exercícios','2dFOuXmueuI','Portal da Matemática OBMEP']
};
const assigned={
 '13-1':'comprimento','13-2':'comprimento','13-3':'conversao','13-4':'perimetro','13-5':'perimetro','13-6':'perimetro',
 '14-1':'area','14-2':'quadrado','14-3':'retangulo','14-4':'triangulo','14-5':'areaTreino','14-6':'planificacao','14-7':'areaCaixa',
 '15-1':'volume','15-2':'grandezas6','15-3':'volume','15-4':'capacidade','15-5':'grandezas6','15-6':'massa','15-7':'massa',
 '16-1':'probabilidade','16-2':'evento','16-3':'probabilidade','16-4':'dados6','16-5':'dados6','16-6':'linhas'
};
export const referenceFor=topic=>sources[assigned[topic]];
