// Títulos conferidos no catálogo oficial do Portal da OBMEP e nos metadados públicos do vídeo.
const sources={
 comprimento:['Unidades de Medida de Comprimento','0ZjyjlHddik'],
 perimetro:['Exercícios sobre Unidades de Medida de Comprimento 1','tul26lcecr4'],
 area:['Unidades de Medida de Área','2tj05D6ecEc'],
 areaTreino:['Exercícios de Medidas de Área 1','DkFtMUt-TbI'],
 triangulo:['Áreas de Paralelogramos e Triângulos','gAkqYcptV2Y'],
 volume:['Paralelepípedo retângulo e seu volume','yngmQHSCulE'],
 capacidade:['Unidades de capacidade e conversões','c5QCQrEbCqI'],
 probabilidade:['Fração como probabilidade','st1NMfGJfNM'],
 estatistica:['Aula 01: Estatística Básica, um começo - Aula 67','EBvryp2QAPk'],
 barras:['Aula 07: Introdução à Análise de Gráficos - Aula 73','FZNb4c-aHrU'],
 linhas:['Aula 08: Gráficos de Linha; Exercícios - Aula 74','2dFOuXmueuI']
};
const assigned={
 '13-1':'comprimento','13-2':'comprimento','13-3':'comprimento','13-4':'perimetro','13-5':'perimetro','13-6':'perimetro',
 '14-1':'area','14-2':'area','14-3':'area','14-4':'triangulo','14-5':'areaTreino',
 '15-1':'volume','15-2':'volume','15-3':'volume','15-4':'capacidade','15-5':'capacidade',
 '16-1':'probabilidade','16-2':'probabilidade','16-3':'probabilidade','16-4':'estatistica','16-5':'barras','16-6':'linhas'
};
export const referenceFor=topic=>sources[assigned[topic]];
