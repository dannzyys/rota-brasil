import iguacu from './assets/iguacu.jpg';
import cristo from './assets/cristo.jpg';
import lencois from './assets/lencois.jpg';
import pelourinho from './assets/pelourinho.jpg';
import teatro from './assets/teatro.jpg';
import chapada from './assets/chapada.jpg';
import pantanal from './assets/pantanal.jpg';
import noronha from './assets/noronha.jpg';
import ouroPreto from './assets/ouro-preto.jpg';
import capivara from './assets/capivara.jpg';
import bonito from './assets/bonito.jpg';
import brasilia from './assets/brasilia.jpg';
import saoJoao from './assets/sao-joao.jpg';
import pao from './assets/pao-de-acucar.jpg';
import pampa from './assets/pampa.jpg';
import mangue from './assets/mangue.jpg';
import frevo from './assets/frevo.jpg';
import acaraje from './assets/acaraje.jpg';
import macapa from './assets/macapa.jpg';
import vitoria from './assets/vitoria.jpg';
import livramento from './assets/livramento.jpg';
import oiapoque from './assets/oiapoque.jpg';
import boaVista from './assets/boa-vista.jpg';
import mapa from './assets/mapa-brasil.png';
import type { Category, Difficulty, GeographyTopic } from './game.ts';

export const photos = {
  iguacu: { src: iguacu, title: 'Cataratas do Iguaçu', region: 'Paraná', alt: 'Passarela diante das Cataratas do Iguaçu' },
  cristo: { src: cristo, title: 'Cristo Redentor', region: 'Rio de Janeiro', alt: 'Cristo Redentor visto da base da estátua' },
  lencois: { src: lencois, title: 'Lençóis Maranhenses', region: 'Maranhão', alt: 'Lagoa azul entre dunas de areia clara' },
  pelourinho: { src: pelourinho, title: 'Pelourinho', region: 'Bahia', alt: 'Rua de paralelepípedos e casarões coloridos de Salvador' },
  teatro: { src: teatro, title: 'Teatro Amazonas', region: 'Amazonas', alt: 'Fachada do Teatro Amazonas com sua cúpula colorida' },
  chapada: { src: chapada, title: 'Chapada Diamantina', region: 'Bahia', alt: 'Relevo e vegetação da Chapada Diamantina' },
  pantanal: { src: pantanal, title: 'Pantanal', region: 'Mato Grosso', alt: 'Vista aérea da planície alagada do Pantanal' },
  noronha: { src: noronha, title: 'Fernando de Noronha', region: 'Pernambuco', alt: 'Praia de águas turquesa com o Morro Dois Irmãos ao fundo' },
  ouroPreto: { src: ouroPreto, title: 'Ouro Preto', region: 'Minas Gerais', alt: 'Casario histórico de Ouro Preto' },
  capivara: { src: capivara, title: 'Serra da Capivara', region: 'Piauí', alt: 'Arco de rocha natural na Serra da Capivara' },
  bonito: { src: bonito, title: 'Rio Formoso, Bonito', region: 'Mato Grosso do Sul', alt: 'Águas do Rio Formoso cercadas de vegetação' },
  brasilia: { src: brasilia, title: 'Congresso Nacional', region: 'Distrito Federal', alt: 'Congresso Nacional ao pôr do sol' },
  saoJoao: { src: saoJoao, title: 'São João de Campina Grande', region: 'Paraíba', alt: 'Festa de São João no Parque do Povo' },
  pao: { src: pao, title: 'Pão de Açúcar', region: 'Rio de Janeiro', alt: 'Pão de Açúcar visto da Enseada de Botafogo' },
  pampa: { src: pampa, title: 'Cerro de Palomas', region: 'Rio Grande do Sul', alt: 'Campos do Pampa ao redor do Cerro de Palomas' },
  mangue: { src: mangue, title: 'Manguezal de Bertioga', region: 'São Paulo', alt: 'Vegetação de mangue às margens da água em Bertioga' },
  frevo: { src: frevo, title: 'Frevo em Olinda', region: 'Pernambuco', alt: 'Passista de frevo em Olinda' },
  acaraje: { src: acaraje, title: 'Acarajé', region: 'Bahia', alt: 'Acarajé servido com recheio' },
  macapa: { src: macapa, title: 'Marco Zero do Equador', region: 'Macapá, Amapá', alt: 'Monumento do Marco Zero em Macapá' },
  vitoria: { src: vitoria, title: 'Baía de Vitória', region: 'Espírito Santo', alt: 'Vista aérea da baía e da Terceira Ponte, em Vitória' },
  livramento: { src: livramento, title: 'Santana do Livramento e Rivera', region: 'Brasil e Uruguai', alt: 'Área urbana na fronteira entre Santana do Livramento e Rivera' },
  oiapoque: { src: oiapoque, title: 'Ponte sobre o Oiapoque', region: 'Brasil e Guiana Francesa', alt: 'Ponte internacional sobre o rio Oiapoque' },
  boaVista: { src: boaVista, title: 'Boa Vista', region: 'Roraima', alt: 'Centro de Boa Vista, capital de Roraima' },
  map: { src: mapa, title: 'Mapa do Brasil', region: 'Estados e regiões', alt: 'Mapa do Brasil com os limites dos estados e uma cor para cada região' },
};

export type Photo = (typeof photos)[keyof typeof photos];

type QuestionContent = {
  level: Difficulty;
  prompt: string;
  answer: string;
  distractors: readonly [string, string, string];
  explanation: string;
  photo: Photo;
};

export type Question = QuestionContent & (
  { category: 'Geografia'; topic: GeographyTopic } |
  { category: Exclude<Category, 'Geografia'>; topic?: never }
);

function geo(
  topic: GeographyTopic, level: Difficulty, prompt: string, answer: string,
  distractors: QuestionContent['distractors'], explanation: string, photo: Photo = photos.map,
): Question {
  return { category: 'Geografia', topic, level, prompt, answer, distractors, explanation, photo };
}

export const questions: readonly Question[] = [
  {
    category: 'Destinos', level: 0, photo: photos.iguacu,
    prompt: 'Além do Brasil, em que país ficam as Cataratas do Iguaçu?',
    answer: 'Argentina', distractors: ['Paraguai', 'Uruguai', 'Bolívia'],
    explanation: 'As quedas ficam entre Foz do Iguaçu, no Paraná, e Puerto Iguazú, na Argentina. O Paraguai é vizinho da região, mas não tem uma margem nas cataratas.',
  },
  {
    category: 'Destinos', level: 0, photo: photos.cristo,
    prompt: 'Em qual morro fica o Cristo Redentor?',
    answer: 'Corcovado', distractors: ['Morro da Urca', 'Pedra da Gávea', 'Pão de Açúcar'],
    explanation: 'O Cristo fica no alto do Corcovado, dentro do Parque Nacional da Tijuca. É lá que chega o trem que parte do Cosme Velho.',
  },
  {
    category: 'Destinos', level: 0, photo: photos.pelourinho,
    prompt: 'Em qual cidade ficam o Pelourinho e o Elevador Lacerda?',
    answer: 'Salvador', distractors: ['Recife', 'São Luís', 'João Pessoa'],
    explanation: 'Os dois ficam no centro de Salvador. O Elevador Lacerda liga a Cidade Alta à Cidade Baixa, perto do Mercado Modelo.',
  },
  {
    category: 'Destinos', level: 1, photo: photos.pao,
    prompt: 'Qual é a primeira parada do bondinho do Pão de Açúcar?',
    answer: 'Morro da Urca', distractors: ['Morro da Babilônia', 'Morro Dois Irmãos', 'Morro do Leme'],
    explanation: 'O trajeto tem dois trechos. O primeiro vai da Praia Vermelha ao Morro da Urca. O segundo segue até o Pão de Açúcar.',
  },
  {
    category: 'Destinos', level: 1, photo: photos.noronha,
    prompt: 'A qual estado pertence Fernando de Noronha?',
    answer: 'Pernambuco', distractors: ['Rio Grande do Norte', 'Paraíba', 'Ceará'],
    explanation: 'Fernando de Noronha é um distrito estadual de Pernambuco, embora o arquipélago fique mais perto do litoral potiguar do que do pernambucano.',
  },
  {
    category: 'Destinos', level: 2, photo: photos.chapada,
    prompt: 'Em qual chapada fica o Morro do Pai Inácio?',
    answer: 'Chapada Diamantina', distractors: ['Chapada dos Veadeiros', 'Chapada dos Guimarães', 'Chapada das Mesas'],
    explanation: 'Os dois passeios ficam na Chapada Diamantina, no interior da Bahia. O Morro do Pai Inácio é conhecido pela vista das serras ao redor.',
  },
  {
    category: 'Natureza', level: 0, photo: photos.lencois,
    prompt: 'De onde vem a água das lagoas dos Lençóis Maranhenses?',
    answer: 'A água da chuva', distractors: ['A maré do Atlântico', 'As cheias do Rio Parnaíba', 'A água de nascentes termais'],
    explanation: 'A água das chuvas se acumula entre as dunas. Muitas dessas lagoas diminuem ou secam com a chegada da estação seca.',
  },
  {
    category: 'Natureza', level: 0, photo: photos.pantanal,
    prompt: 'Por que áreas do Pantanal alagam em parte do ano?',
    answer: 'Pelo ciclo anual de cheias e secas', distractors: ['Pela variação das marés', 'Pelo degelo sazonal das serras', 'Pela abertura de represas a cada estação'],
    explanation: 'O nível dos rios sobe e alaga a planície na época de cheia. Na seca, a água recua e expõe áreas que estavam submersas.',
  },
  {
    category: 'Natureza', level: 1, photo: photos.pampa,
    prompt: 'Qual bioma tem grandes campos no sul do Rio Grande do Sul?',
    answer: 'Pampa', distractors: ['Cerrado', 'Caatinga', 'Pantanal'],
    explanation: 'No Brasil, o Pampa ocorre apenas no Rio Grande do Sul. Os campos de gramíneas são uma de suas paisagens mais características.',
  },
  {
    category: 'Natureza', level: 2, photo: photos.bonito,
    prompt: 'Qual rocha ajuda a deixar os rios de Bonito tão claros?',
    answer: 'Calcário', distractors: ['Granito', 'Basalto', 'Arenito'],
    explanation: 'A região de Bonito tem um relevo rico em rochas calcárias. Os processos ligados ao calcário ajudam a explicar a baixa quantidade de partículas em suspensão em muitos rios do destino.',
  },
  {
    category: 'Natureza', level: 1, photo: photos.mangue,
    prompt: 'Qual lugar perto do mar tem árvores com raízes expostas e muitos caranguejos?',
    answer: 'Manguezal', distractors: ['Restinga', 'Mata de araucárias', 'Campo rupestre'],
    explanation: 'Manguezais se desenvolvem em zonas de maré, muitas vezes onde o rio encontra o mar. São berçários para várias espécies de peixes e crustáceos.',
  },
  {
    category: 'Natureza', level: 2, photo: photos.pantanal,
    prompt: 'Além do Brasil, em quais países fica o Pantanal?',
    answer: 'Bolívia e Paraguai', distractors: ['Argentina e Paraguai', 'Bolívia e Peru', 'Argentina e Uruguai'],
    explanation: 'A maior parte do Pantanal fica no Brasil, mas a planície alagável também alcança a Bolívia e o Paraguai.',
  },
  {
    category: 'Cultura', level: 0, photo: photos.saoJoao,
    prompt: 'Qual cidade da Paraíba faz seu São João no Parque do Povo?',
    answer: 'Campina Grande', distractors: ['João Pessoa', 'Patos', 'Sousa'],
    explanation: 'O Parque do Povo é o centro das festas juninas de Campina Grande, com quadrilhas, forró e comidas típicas.',
  },
  {
    category: 'Cultura', level: 0, photo: photos.frevo,
    prompt: 'Qual dança de Recife e Olinda usa sombrinhas coloridas?',
    answer: 'Frevo', distractors: ['Carimbó', 'Jongo', 'Samba de roda'],
    explanation: 'O frevo se desenvolveu no carnaval pernambucano. Os passos acrobáticos e as sombrinhas fazem parte da sua identidade.',
  },
  {
    category: 'Cultura', level: 1, photo: photos.acaraje,
    prompt: 'De que feijão é feita a massa do acarajé?',
    answer: 'Feijão-fradinho', distractors: ['Feijão-preto', 'Feijão-carioca', 'Feijão-vermelho'],
    explanation: 'A massa de feijão-fradinho é batida e frita no azeite de dendê. O ofício das baianas de acarajé é patrimônio cultural brasileiro.',
  },
  {
    category: 'Cultura', level: 2, photo: photos.teatro,
    prompt: 'Qual produto trouxe riqueza a Manaus na época da construção do Teatro Amazonas?',
    answer: 'Borracha', distractors: ['Café', 'Açúcar', 'Ouro'],
    explanation: 'A exportação de borracha trouxe riqueza para Manaus no fim do século XIX. O Teatro Amazonas é um dos marcos desse período.',
  },
  {
    category: 'Cultura', level: 2, photo: photos.ouroPreto,
    prompt: 'Qual era o nome de Ouro Preto no tempo do Brasil colonial?',
    answer: 'Vila Rica', distractors: ['Arraial do Tijuco', 'Vila de São José del-Rei', 'Vila do Ribeirão do Carmo'],
    explanation: 'Ouro Preto foi chamada de Vila Rica durante a época colonial. O Arraial do Tijuco, por exemplo, deu origem a Diamantina.',
  },
  {
    category: 'Cultura', level: 1, photo: photos.capivara,
    prompt: 'O que ficou gravado nas rochas da Serra da Capivara?',
    answer: 'Pinturas feitas por povos antigos', distractors: ['Mapas feitos por navegadores', 'Marcas de antigas minas de ouro', 'Inscrições de fortes coloniais'],
    explanation: 'Os abrigos rochosos do parque conservam vestígios de ocupação humana e pinturas que retratam cenas de caça, dança e outros aspectos da vida de seus autores.',
  },
  {
    category: 'Geografia', topic: 'Capitais e estados', level: 0, photo: photos.brasilia,
    prompt: 'Qual era a capital do Brasil antes de Brasília?',
    answer: 'Rio de Janeiro', distractors: ['Salvador', 'Belo Horizonte', 'Goiânia'],
    explanation: 'A capital federal passou do Rio de Janeiro para Brasília em 21 de abril de 1960. Salvador havia sido a primeira capital do Brasil colonial.',
  },
  {
    category: 'Geografia', topic: 'Capitais e estados', level: 1, photo: photos.macapa,
    prompt: 'Em qual capital fica o Marco Zero da linha do Equador?',
    answer: 'Macapá', distractors: ['Boa Vista', 'Belém', 'Manaus'],
    explanation: 'O monumento Marco Zero do Equador fica em Macapá, capital do Amapá, onde a linha passa pelo município.',
  },
  {
    category: 'Geografia', topic: 'Capitais e estados', level: 1, photo: photos.vitoria,
    prompt: 'Qual destas capitais tem o centro histórico em uma ilha?',
    answer: 'Vitória', distractors: ['Fortaleza', 'Natal', 'Maceió'],
    explanation: 'O núcleo de Vitória fica na Ilha de Vitória. O município inclui outras ilhas e também uma área continental.',
  },
  {
    category: 'Geografia', topic: 'Fronteiras', level: 1, photo: photos.livramento,
    prompt: 'Qual é o único estado brasileiro que faz fronteira com o Uruguai?',
    answer: 'Rio Grande do Sul', distractors: ['Santa Catarina', 'Paraná', 'Mato Grosso do Sul'],
    explanation: 'A fronteira com o Uruguai fica toda no Rio Grande do Sul. Santana do Livramento e a uruguaia Rivera são cidades vizinhas na divisa.',
  },
  {
    category: 'Geografia', topic: 'Fronteiras', level: 2, photo: photos.oiapoque,
    prompt: 'Qual estado faz fronteira com a Guiana Francesa?',
    answer: 'Amapá', distractors: ['Roraima', 'Pará', 'Amazonas'],
    explanation: 'O Amapá faz fronteira com a Guiana Francesa, território ultramarino da França. O rio Oiapoque marca parte dessa divisa.',
  },
  {
    category: 'Geografia', topic: 'Capitais e estados', level: 2, photo: photos.boaVista,
    prompt: 'Qual destas capitais brasileiras está mais ao norte?',
    answer: 'Boa Vista', distractors: ['Macapá', 'Belém', 'Manaus'],
    explanation: 'Boa Vista fica no hemisfério norte. Macapá está junto à linha do Equador, enquanto Belém e Manaus ficam ao sul dela.',
  },
  geo('Capitais e estados', 0, 'Qual é a capital de Santa Catarina?', 'Florianópolis',
    ['Joinville', 'Blumenau', 'Itajaí'], 'Florianópolis é a capital de Santa Catarina. Parte da cidade fica na ilha de Santa Catarina.'),
  geo('Capitais e estados', 0, 'Qual é a capital de Sergipe?', 'Aracaju',
    ['Maceió', 'João Pessoa', 'Natal'], 'Aracaju fica no litoral sergipano, perto da foz do rio Sergipe.'),
  geo('Capitais e estados', 1, 'Qual capital fica à beira do Rio Negro?', 'Manaus',
    ['Belém', 'Porto Velho', 'Macapá'], 'Manaus fica perto de onde o Rio Negro encontra o Solimões.', photos.teatro),
  geo('Capitais e estados', 2, 'Qual é a única capital do Nordeste sem litoral?', 'Teresina',
    ['São Luís', 'Recife', 'Maceió'], 'Teresina fica no interior do Piauí, perto da divisa com o Maranhão. As outras capitais nordestinas ficam no litoral.'),
  geo('Capitais e estados', 2, 'Qual cidade virou a capital de Minas Gerais no lugar de Ouro Preto?', 'Belo Horizonte',
    ['Juiz de Fora', 'Mariana', 'Sabará'], 'Belo Horizonte foi planejada para ser a nova capital mineira e tomou o lugar de Ouro Preto em 1897.', photos.ouroPreto),

  geo('Fronteiras', 0, 'Qual destes países não faz fronteira com o Brasil?', 'Chile',
    ['Peru', 'Colômbia', 'Bolívia'], 'Chile e Equador são os únicos países da América do Sul sem fronteira com o Brasil.'),
  geo('Fronteiras', 0, 'Qual destes estados faz fronteira com a Argentina?', 'Santa Catarina',
    ['São Paulo', 'Mato Grosso do Sul', 'Minas Gerais'], 'Santa Catarina, Paraná e Rio Grande do Sul fazem fronteira com a Argentina.'),
  geo('Fronteiras', 1, 'Com quais países o Acre faz fronteira?', 'Peru e Bolívia',
    ['Peru e Colômbia', 'Bolívia e Paraguai', 'Colômbia e Venezuela'], 'O Acre faz fronteira com o Peru a oeste e com a Bolívia ao sul.'),
  geo('Fronteiras', 1, 'Qual país faz fronteira com os estados do Amazonas e de Roraima?', 'Venezuela',
    ['Peru', 'Colômbia', 'Guiana'], 'A Venezuela faz fronteira com o Amazonas ao sul e com Roraima a leste.'),
  geo('Fronteiras', 2, 'Qual destes estados faz fronteira com o Paraguai?', 'Paraná',
    ['Santa Catarina', 'Rio Grande do Sul', 'Mato Grosso'], 'O Paraná faz fronteira com o Paraguai. A Ponte da Amizade liga Foz do Iguaçu a Ciudad del Este.'),
  geo('Fronteiras', 2, 'Qual destes estados faz fronteira com o Peru?', 'Amazonas',
    ['Rondônia', 'Pará', 'Mato Grosso'], 'O Peru faz fronteira com o Amazonas e com o Acre.'),
  geo('Fronteiras', 2, 'Qual estado faz fronteira com a Bolívia e com o Paraguai?', 'Mato Grosso do Sul',
    ['Mato Grosso', 'Paraná', 'Rondônia'], 'Mato Grosso do Sul é o único estado brasileiro que faz fronteira com os dois países.'),

  geo('Rios e relevo', 0, 'Qual rio encontra o Solimões perto de Manaus?', 'Rio Negro',
    ['Rio Madeira', 'Rio Tapajós', 'Rio Xingu'], 'No Encontro das Águas, o Rio Negro se junta ao Solimões. A partir dali, o rio é chamado de Amazonas.'),
  geo('Rios e relevo', 0, 'Em qual rio fica a usina de Itaipu?', 'Rio Paraná',
    ['Rio Paraguai', 'Rio Uruguai', 'Rio Iguaçu'], 'A usina de Itaipu fica no Rio Paraná e é compartilhada pelo Brasil e pelo Paraguai.'),
  geo('Rios e relevo', 0, 'Qual serra acompanha boa parte do litoral de São Paulo?', 'Serra do Mar',
    ['Serra da Canastra', 'Serra do Espinhaço', 'Serra da Mantiqueira'], 'A Serra do Mar acompanha a costa em vários estados. Em São Paulo, ela separa boa parte do litoral do planalto.'),
  geo('Rios e relevo', 1, 'Em qual estado nasce o Rio São Francisco?', 'Minas Gerais',
    ['Bahia', 'Goiás', 'Pernambuco'], 'A nascente histórica do Rio São Francisco fica na Serra da Canastra, em Minas Gerais.'),
  geo('Rios e relevo', 1, 'Qual rio passa por Porto Velho?', 'Rio Madeira',
    ['Rio Negro', 'Rio Tocantins', 'Rio Tapajós'], 'Porto Velho, capital de Rondônia, fica às margens do Rio Madeira.'),
  geo('Rios e relevo', 1, 'Qual rio passa por Corumbá, no Pantanal?', 'Rio Paraguai',
    ['Rio Paraná', 'Rio São Francisco', 'Rio Tocantins'], 'O Rio Paraguai passa por Corumbá, em Mato Grosso do Sul. Quando o rio sobe, ele alaga parte do Pantanal.', photos.pantanal),
  geo('Rios e relevo', 2, 'Entre quais estados o Rio São Francisco chega ao mar?', 'Alagoas e Sergipe',
    ['Bahia e Sergipe', 'Pernambuco e Alagoas', 'Bahia e Espírito Santo'], 'A foz do Rio São Francisco fica entre Piaçabuçu, em Alagoas, e Brejo Grande, em Sergipe.'),
  geo('Rios e relevo', 2, 'Qual rio passa entre Teresina e Timon?', 'Rio Parnaíba',
    ['Rio Potengi', 'Rio Jaguaribe', 'Rio Capibaribe'], 'O Rio Parnaíba separa Teresina, no Piauí, de Timon, no Maranhão.'),
  geo('Rios e relevo', 2, 'Qual rio marca parte da divisa entre Tocantins e Mato Grosso?', 'Rio Araguaia',
    ['Rio Xingu', 'Rio São Francisco', 'Rio Paraná'], 'O Rio Araguaia marca trechos da divisa entre esses estados e se junta ao Rio Tocantins mais ao norte.'),

  geo('Regiões e biomas', 0, 'Qual região brasileira não tem litoral?', 'Centro-Oeste',
    ['Norte', 'Sudeste', 'Sul'], 'Goiás, Mato Grosso, Mato Grosso do Sul e o Distrito Federal ficam no Centro-Oeste, longe da costa.'),
  geo('Regiões e biomas', 0, 'Qual destes estados fica na região Norte?', 'Tocantins',
    ['Goiás', 'Maranhão', 'Mato Grosso'], 'Tocantins é um dos sete estados da região Norte e tem Palmas como capital.'),
  geo('Regiões e biomas', 0, 'Em qual região ficam Sergipe e Alagoas?', 'Nordeste',
    ['Norte', 'Sudeste', 'Centro-Oeste'], 'Os dois estados ficam no Nordeste e são vizinhos. Parte da divisa entre eles acompanha o Rio São Francisco.'),
  geo('Regiões e biomas', 1, 'Qual região brasileira tem mais estados?', 'Nordeste',
    ['Norte', 'Sudeste', 'Centro-Oeste'], 'O Nordeste tem nove estados. Em seguida vem o Norte, com sete.'),
  geo('Regiões e biomas', 1, 'Qual é o maior estado do Nordeste em área?', 'Bahia',
    ['Maranhão', 'Piauí', 'Ceará'], 'A Bahia é o estado de maior área no Nordeste. Sua capital é Salvador.', photos.chapada),
  geo('Regiões e biomas', 1, 'Qual bioma cobre a maior parte de Goiás?', 'Cerrado',
    ['Caatinga', 'Pantanal', 'Mata Atlântica'], 'O Cerrado ocupa grande parte do Brasil Central. Ele tem campos, arbustos e diferentes tipos de mata.'),
  geo('Regiões e biomas', 2, 'Qual bioma só existe no Brasil e ocupa boa parte do interior do Nordeste?', 'Caatinga',
    ['Cerrado', 'Pampa', 'Mata Atlântica'], 'A Caatinga é um bioma brasileiro, com plantas adaptadas a longos períodos de seca.', photos.capivara),
  geo('Regiões e biomas', 2, 'Qual é o menor estado brasileiro em área?', 'Sergipe',
    ['Alagoas', 'Espírito Santo', 'Rio de Janeiro'], 'Sergipe é o menor dos 26 estados em área. O Distrito Federal é menor, mas não é um estado.'),
  geo('Regiões e biomas', 2, 'Qual destes estados é maior que o Paraná em área?', 'Rio Grande do Sul',
    ['Santa Catarina', 'Ceará', 'Pernambuco'], 'O Rio Grande do Sul tem uma área maior do que a dos outros dois estados da região Sul.', photos.pampa),

  {
    category: 'Destinos', level: 0, photo: photos.brasilia,
    prompt: 'Em qual cidade fica a Praça dos Três Poderes?',
    answer: 'Brasília', distractors: ['Goiânia', 'Belo Horizonte', 'Rio de Janeiro'],
    explanation: 'A praça, em Brasília, reúne o Congresso Nacional, o Palácio do Planalto e o Supremo Tribunal Federal.',
  },
  {
    category: 'Destinos', level: 1, photo: photos.bonito,
    prompt: 'Em qual estado fica Bonito, conhecido pelos rios de água clara?',
    answer: 'Mato Grosso do Sul', distractors: ['Mato Grosso', 'Goiás', 'Minas Gerais'],
    explanation: 'Bonito fica no sudoeste de Mato Grosso do Sul, perto da Serra da Bodoquena.',
  },
  {
    category: 'Natureza', level: 1, photo: photos.bonito,
    prompt: 'Como as plantas na beira de um rio ajudam a proteger suas margens?',
    answer: 'As raízes ajudam a segurar a terra',
    distractors: ['As folhas aumentam a força da água', 'Os galhos fazem o rio mudar de rumo', 'As flores impedem que a água evapore'],
    explanation: 'As raízes ajudam a manter a terra no lugar. Assim, menos solo cai no rio com a chuva ou com a correnteza.',
  },
  {
    category: 'Natureza', level: 0, photo: photos.noronha,
    prompt: 'O que faz o nível do mar subir e descer ao longo do dia?',
    answer: 'A atração da Lua e do Sol', distractors: ['O vento que sopra da terra', 'As correntes do fundo do mar', 'A chuva que cai perto da costa'],
    explanation: 'As marés são causadas principalmente pela atração da Lua e também pela do Sol.',
  },
  {
    category: 'Cultura', level: 1, photo: photos.brasilia,
    prompt: 'Quem desenhou o prédio do Congresso Nacional, em Brasília?',
    answer: 'Oscar Niemeyer', distractors: ['Lúcio Costa', 'Burle Marx', 'Aleijadinho'],
    explanation: 'Oscar Niemeyer desenhou o Congresso Nacional. Lúcio Costa fez o plano da cidade de Brasília.',
  },
  {
    category: 'Cultura', level: 0, photo: photos.saoJoao,
    prompt: 'Que estilo de música costuma tocar nas quadrilhas de São João?',
    answer: 'Forró', distractors: ['Choro', 'Bossa nova', 'Samba-enredo'],
    explanation: 'O forró é parte das festas de São João no Nordeste e acompanha muitas quadrilhas.',
  },
];
