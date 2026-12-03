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
    prompt: 'Em qual estado ficam as Cataratas do Iguaçu?',
    answer: 'Paraná', distractors: ['São Paulo', 'Minas Gerais', 'Rio Grande do Sul'],
    explanation: 'O lado brasileiro das cataratas fica em Foz do Iguaçu, no oeste do Paraná.',
  },
  {
    category: 'Destinos', level: 0, photo: photos.cristo,
    prompt: 'Em qual cidade fica o Cristo Redentor?',
    answer: 'Rio de Janeiro', distractors: ['Salvador', 'São Paulo', 'Brasília'],
    explanation: 'A estátua fica no Rio de Janeiro e é um dos pontos turísticos mais conhecidos da cidade.',
  },
  {
    category: 'Destinos', level: 0, photo: photos.pelourinho,
    prompt: 'Em qual cidade fica o Pelourinho?',
    answer: 'Salvador', distractors: ['Fortaleza', 'Recife', 'São Luís'],
    explanation: 'O Pelourinho fica no centro histórico de Salvador e é conhecido pelos casarões coloridos.',
  },
  {
    category: 'Destinos', level: 0, photo: photos.pao,
    prompt: 'O que os visitantes pegam para subir ao Pão de Açúcar?',
    answer: 'Bondinho', distractors: ['Barco', 'Metrô', 'Ônibus'],
    explanation: 'O bondinho atravessa o ar entre os morros e tem vista para a Baía de Guanabara.',
  },
  {
    category: 'Destinos', level: 1, photo: photos.noronha,
    prompt: 'A qual estado pertence Fernando de Noronha?',
    answer: 'Pernambuco', distractors: ['São Paulo', 'Espírito Santo', 'Pará'],
    explanation: 'O conjunto de ilhas faz parte de Pernambuco e fica no Oceano Atlântico.',
  },
  {
    category: 'Destinos', level: 1, photo: photos.brasilia,
    prompt: 'Em qual cidade fica a Praça dos Três Poderes?',
    answer: 'Brasília', distractors: ['Belo Horizonte', 'Goiânia', 'Curitiba'],
    explanation: 'A praça fica em Brasília, perto do Congresso Nacional e do Palácio do Planalto.',
  },
  {
    category: 'Destinos', level: 1, photo: photos.ouroPreto,
    prompt: 'Em qual estado fica a cidade histórica de Ouro Preto?',
    answer: 'Minas Gerais', distractors: ['Goiás', 'Rio de Janeiro', 'Bahia'],
    explanation: 'Ouro Preto fica em Minas Gerais. A cidade é conhecida pelas igrejas antigas e pelas ruas de pedra.',
  },
  {
    category: 'Destinos', level: 2, photo: photos.chapada,
    prompt: 'Em qual estado fica a Chapada Diamantina?',
    answer: 'Bahia', distractors: ['Mato Grosso', 'Goiás', 'São Paulo'],
    explanation: 'A Chapada Diamantina fica no interior da Bahia e tem trilhas, grutas e cachoeiras.',
  },

  {
    category: 'Natureza', level: 0, photo: photos.lencois,
    prompt: 'De onde vem a água das lagoas dos Lençóis Maranhenses?',
    answer: 'Da chuva', distractors: ['Do mar', 'De um lago vizinho', 'De uma represa'],
    explanation: 'A chuva enche os espaços entre as dunas. Na época seca, muitas lagoas ficam menores.',
  },
  {
    category: 'Natureza', level: 0, photo: photos.pantanal,
    prompt: 'Qual destes animais vive no Pantanal?',
    answer: 'Capivara', distractors: ['Girafa', 'Urso-polar', 'Canguru'],
    explanation: 'É comum ver capivaras em grupos perto de rios e lagoas do Pantanal.',
  },
  {
    category: 'Natureza', level: 0, photo: photos.bonito,
    prompt: 'Como é a água dos rios onde os turistas mergulham em Bonito?',
    answer: 'Bem clara', distractors: ['Cheia de lama', 'Salgada', 'De cor preta'],
    explanation: 'A água é tão clara que dá para ver peixes e plantas mesmo da superfície em vários trechos.',
  },
  {
    category: 'Natureza', level: 0, photo: photos.noronha,
    prompt: 'O que mais faz o nível do mar subir e descer ao longo do dia?',
    answer: 'A força da Lua', distractors: ['As chuvas', 'O vento da praia', 'O calor da areia'],
    explanation: 'A força da Lua é a principal causa das marés. O Sol também ajuda a mudar o nível do mar.',
  },
  {
    category: 'Natureza', level: 1, photo: photos.pampa,
    prompt: 'Qual paisagem é comum no Pampa?',
    answer: 'Campos abertos', distractors: ['Dunas de areia', 'Florestas fechadas', 'Manguezais'],
    explanation: 'O Pampa tem grandes campos de capim. No Brasil, ele fica no Rio Grande do Sul.',
  },
  {
    category: 'Natureza', level: 1, photo: photos.mangue,
    prompt: 'Onde muitos caranguejos vivem entre raízes perto do mar?',
    answer: 'No manguezal', distractors: ['Nas dunas', 'Nos campos', 'Nas corredeiras'],
    explanation: 'Nos manguezais, a água da maré chega às raízes. O local abriga caranguejos, peixes e aves.',
  },
  {
    category: 'Natureza', level: 1, photo: photos.bonito,
    prompt: 'Como as raízes das plantas protegem a beira de um rio?',
    answer: 'Seguram a terra', distractors: ['Deixam a água salgada', 'Aumentam a correnteza', 'Esquentam a água'],
    explanation: 'As raízes mantêm a terra no lugar. Assim, menos barro cai no rio quando chove.',
  },
  {
    category: 'Natureza', level: 2, photo: photos.pantanal,
    prompt: 'O que acontece com os campos do Pantanal na época de muita chuva?',
    answer: 'Muitos ficam alagados', distractors: ['Ficam cobertos de areia', 'Secam por completo', 'Deixam de ter rios por perto'],
    explanation: 'Os rios do Pantanal enchem e a água se espalha pelos campos. Na seca, a água baixa.',
  },
  {
    category: 'Natureza', level: 2, photo: photos.pantanal,
    prompt: 'Qual destes animais do Pantanal é um réptil?',
    answer: 'Jacaré', distractors: ['Capivara', 'Arara', 'Onça-pintada'],
    explanation: 'O jacaré é um réptil. Ele põe ovos e passa parte do tempo na água.',
  },

  {
    category: 'Cultura', level: 0, photo: photos.saoJoao,
    prompt: 'Qual festa tem quadrilha e fogueira?',
    answer: 'Festa junina', distractors: ['Carnaval', 'Páscoa', 'Réveillon'],
    explanation: 'As festas juninas têm quadrilhas, fogueiras e comidas como milho cozido e canjica.',
  },
  {
    category: 'Cultura', level: 0, photo: photos.frevo,
    prompt: 'Qual dança de Recife e Olinda usa sombrinhas coloridas?',
    answer: 'Frevo', distractors: ['Forró', 'Samba', 'Funk'],
    explanation: 'As sombrinhas coloridas e os passos rápidos fazem parte do frevo no Carnaval de Pernambuco.',
  },
  {
    category: 'Cultura', level: 0, photo: photos.saoJoao,
    prompt: 'Qual ritmo costuma tocar nas festas de São João?',
    answer: 'Forró', distractors: ['Bossa nova', 'Rock', 'Funk'],
    explanation: 'O forró acompanha muitas festas de São João, principalmente no Nordeste.',
  },
  {
    category: 'Cultura', level: 1, photo: photos.acaraje,
    prompt: 'Qual destas comidas é típica da Bahia?',
    answer: 'Acarajé', distractors: ['Pão de queijo', 'Churrasco gaúcho', 'Barreado'],
    explanation: 'O acarajé é um bolinho de feijão frito no azeite de dendê, muito comum em Salvador.',
  },
  {
    category: 'Cultura', level: 1, photo: photos.capivara,
    prompt: 'O que povos antigos deixaram nas rochas da Serra da Capivara?',
    answer: 'Pinturas', distractors: ['Placas de metal', 'Tijolos', 'Moedas'],
    explanation: 'As pinturas nas pedras mostram pessoas, animais e cenas de caça e dança.',
  },
  {
    category: 'Cultura', level: 2, photo: photos.brasilia,
    prompt: 'Quem ficou conhecido por desenhar prédios de Brasília?',
    answer: 'Oscar Niemeyer', distractors: ['Santos Dumont', 'Luiz Gonzaga', 'Cândido Portinari'],
    explanation: 'Oscar Niemeyer desenhou prédios conhecidos de Brasília, como o Congresso Nacional.',
  },
  {
    category: 'Cultura', level: 2, photo: photos.saoJoao,
    prompt: 'Qual instrumento é típico do forró?',
    answer: 'Sanfona', distractors: ['Harpa', 'Saxofone', 'Violino'],
    explanation: 'A sanfona costuma tocar junto com a zabumba e o triângulo no forró.',
  },

  geo('Capitais e estados', 0, 'Qual é a capital do Brasil?', 'Brasília',
    ['Rio de Janeiro', 'São Paulo', 'Salvador'], 'Brasília é a capital do país desde 1960 e fica no Distrito Federal.', photos.brasilia),
  geo('Capitais e estados', 0, 'Qual é a capital de Minas Gerais?', 'Belo Horizonte',
    ['Ouro Preto', 'Uberlândia', 'Juiz de Fora'], 'Belo Horizonte é a capital de Minas Gerais desde 1897. Antes dela, a capital era Ouro Preto.'),
  geo('Capitais e estados', 0, 'Qual é a capital do Paraná?', 'Curitiba',
    ['Londrina', 'Maringá', 'Foz do Iguaçu'], 'Curitiba é a capital do Paraná e fica perto da Serra do Mar.'),
  geo('Capitais e estados', 1, 'Qual é a capital do Amazonas?', 'Manaus',
    ['Belém', 'Boa Vista', 'Macapá'], 'Manaus é a capital do Amazonas e fica à beira do Rio Negro.', photos.teatro),
  geo('Capitais e estados', 1, 'De qual estado Salvador é a capital?', 'Bahia',
    ['Sergipe', 'Pernambuco', 'Ceará'], 'Salvador é a capital da Bahia e fica na entrada da Baía de Todos-os-Santos.', photos.pelourinho),
  geo('Capitais e estados', 1, 'Qual é a capital de Pernambuco?', 'Recife',
    ['Olinda', 'João Pessoa', 'Natal'], 'Recife é a capital de Pernambuco e é vizinha de Olinda.'),
  geo('Capitais e estados', 2, 'Qual cidade era a capital do Brasil antes de Brasília?', 'Rio de Janeiro',
    ['Salvador', 'São Paulo', 'Belo Horizonte'], 'O Rio de Janeiro foi a capital do país até 1960, quando a sede do governo mudou para Brasília.', photos.cristo),
  geo('Capitais e estados', 2, 'Qual é a capital de Santa Catarina?', 'Florianópolis',
    ['Joinville', 'Blumenau', 'Itajaí'], 'Florianópolis é a capital de Santa Catarina. Parte da cidade fica em uma ilha.'),
  geo('Capitais e estados', 2, 'De qual estado Vitória é a capital?', 'Espírito Santo',
    ['Rio de Janeiro', 'Bahia', 'Minas Gerais'], 'Vitória é a capital do Espírito Santo e parte da cidade fica em uma ilha.', photos.vitoria),

  geo('Fronteiras', 0, 'Em que parte da América fica o Brasil?', 'América do Sul',
    ['América do Norte', 'América Central', 'Caribe'], 'O Brasil fica na América do Sul e é o maior país dessa parte do continente.'),
  geo('Fronteiras', 0, 'Qual destes países faz fronteira com o Brasil?', 'Peru',
    ['México', 'Chile', 'Equador'], 'O Peru é vizinho do Brasil. Ele faz fronteira com o Acre e com o Amazonas.'),
  geo('Fronteiras', 0, 'Qual país divide as Cataratas do Iguaçu com o Brasil?', 'Argentina',
    ['Uruguai', 'Chile', 'Bolívia'], 'As quedas ficam entre Foz do Iguaçu, no Brasil, e Puerto Iguazú, na Argentina.', photos.iguacu),
  geo('Fronteiras', 1, 'Qual estado brasileiro faz fronteira com o Uruguai?', 'Rio Grande do Sul',
    ['Paraná', 'São Paulo', 'Santa Catarina'], 'Santana do Livramento, no Rio Grande do Sul, fica ao lado da cidade uruguaia de Rivera.', photos.livramento),
  geo('Fronteiras', 1, 'Qual destes países da América do Sul não faz fronteira com o Brasil?', 'Chile',
    ['Bolívia', 'Colômbia', 'Paraguai'], 'O Chile fica na costa do Pacífico, do outro lado da América do Sul.'),
  geo('Fronteiras', 1, 'Qual país vizinho do Brasil tem Montevidéu como capital?', 'Uruguai',
    ['Argentina', 'Paraguai', 'Bolívia'], 'Montevidéu é a capital do Uruguai e fica às margens do Rio da Prata.'),
  geo('Fronteiras', 2, 'Qual país fica do outro lado da Ponte da Amizade, em Foz do Iguaçu?', 'Paraguai',
    ['Argentina', 'Uruguai', 'Bolívia'], 'A Ponte da Amizade liga Foz do Iguaçu, no Brasil, a Ciudad del Este, no Paraguai.'),
  geo('Fronteiras', 2, 'Qual estado brasileiro faz fronteira com a Guiana Francesa?', 'Amapá',
    ['Amazonas', 'Pará', 'Rondônia'], 'O rio Oiapoque marca parte da fronteira entre o Amapá e a Guiana Francesa.', photos.oiapoque),
  geo('Fronteiras', 2, 'Qual destes estados faz fronteira com a Bolívia?', 'Acre',
    ['Pará', 'Ceará', 'Tocantins'], 'O Acre tem fronteira com dois países, a Bolívia e o Peru.'),

  geo('Rios e relevo', 0, 'Qual rio carrega mais água no Brasil?', 'Rio Amazonas',
    ['Rio São Francisco', 'Rio Paraná', 'Rio Tietê'], 'O Rio Amazonas leva mais água do que qualquer outro rio do mundo.'),
  geo('Rios e relevo', 0, 'Qual destes rios passa pela cidade de São Paulo?', 'Rio Tietê',
    ['Rio Negro', 'Rio Uruguai', 'Rio Tocantins'], 'O Rio Tietê passa pela capital paulista e atravessa boa parte do estado.'),
  geo('Rios e relevo', 0, 'Como se chama a parte do país que fica junto ao mar?', 'Litoral',
    ['Serra', 'Vale', 'Planalto'], 'O litoral brasileiro fica à beira do Oceano Atlântico.', photos.noronha),
  geo('Rios e relevo', 1, 'Em qual morro fica o Cristo Redentor?', 'Corcovado',
    ['Pão de Açúcar', 'Morro da Urca', 'Pedra da Gávea'], 'A estátua fica no alto do Corcovado, dentro do Parque Nacional da Tijuca.', photos.cristo),
  geo('Rios e relevo', 1, 'Qual rio é conhecido como Velho Chico?', 'Rio São Francisco',
    ['Rio Tietê', 'Rio Paraguai', 'Rio Amazonas'], 'Velho Chico é o apelido do Rio São Francisco, que passa por estados como Minas Gerais e Bahia.'),
  geo('Rios e relevo', 1, 'Qual destes lugares é conhecido pelas dunas de areia?', 'Lençóis Maranhenses',
    ['Ouro Preto', 'Bonito', 'Pantanal'], 'As dunas dos Lençóis Maranhenses ficam perto do mar, no Maranhão.', photos.lencois),
  geo('Rios e relevo', 2, 'Em qual rio fica a usina de Itaipu?', 'Rio Paraná',
    ['Rio Amazonas', 'Rio São Francisco', 'Rio Tietê'], 'A usina de Itaipu fica no Rio Paraná e é dividida pelo Brasil e pelo Paraguai.'),
  geo('Rios e relevo', 2, 'Qual serra acompanha boa parte da costa de São Paulo?', 'Serra do Mar',
    ['Serra da Canastra', 'Serra do Espinhaço', 'Serra da Capivara'], 'A Serra do Mar acompanha a costa de São Paulo e de outros estados.'),
  geo('Rios e relevo', 2, 'Qual é o ponto mais alto do Brasil?', 'Pico da Neblina',
    ['Pico da Bandeira', 'Corcovado', 'Pão de Açúcar'], 'O Pico da Neblina fica no Amazonas e tem cerca de três mil metros de altitude.'),

  geo('Regiões e biomas', 0, 'Em qual região fica o estado de São Paulo?', 'Sudeste',
    ['Sul', 'Nordeste', 'Centro-Oeste'], 'São Paulo fica no Sudeste, assim como Minas Gerais, Rio de Janeiro e Espírito Santo.'),
  geo('Regiões e biomas', 0, 'Em qual região fica a Bahia?', 'Nordeste',
    ['Norte', 'Sudeste', 'Sul'], 'A Bahia faz parte do Nordeste e tem praias, serras e cidades históricas.'),
  geo('Regiões e biomas', 0, 'Em qual região ficam Paraná e Santa Catarina?', 'Sul',
    ['Norte', 'Sudeste', 'Nordeste'], 'Paraná, Santa Catarina e Rio Grande do Sul formam a região Sul.'),
  geo('Regiões e biomas', 1, 'Em qual região fica Brasília?', 'Centro-Oeste',
    ['Sul', 'Sudeste', 'Norte'], 'Brasília fica no Distrito Federal, na região Centro-Oeste.', photos.brasilia),
  geo('Regiões e biomas', 1, 'Em qual região fica a maior parte da Floresta Amazônica no Brasil?', 'Norte',
    ['Centro-Oeste', 'Sudeste', 'Nordeste'], 'A maior parte da floresta no Brasil fica na região Norte, em estados como Amazonas e Pará.'),
  geo('Regiões e biomas', 1, 'Qual região brasileira tem mais estados?', 'Nordeste',
    ['Norte', 'Sudeste', 'Centro-Oeste'], 'O Nordeste tem nove estados. Em seguida vem o Norte, com sete.'),
  geo('Regiões e biomas', 2, 'Qual bioma ocupa boa parte do interior seco do Nordeste?', 'Caatinga',
    ['Pampa', 'Pantanal', 'Mata Atlântica'], 'Na Caatinga, muitas plantas, como os cactos, conseguem viver por longos períodos sem chuva.', photos.capivara),
  geo('Regiões e biomas', 2, 'Qual bioma ocupa grande parte do Brasil Central?', 'Cerrado',
    ['Pampa', 'Caatinga', 'Mata Atlântica'], 'O Cerrado tem campos, árvores baixas e áreas de mata. Ele cobre boa parte de Goiás.'),
  geo('Regiões e biomas', 2, 'Qual é o maior estado brasileiro em área?', 'Amazonas',
    ['Pará', 'Mato Grosso', 'Minas Gerais'], 'O Amazonas é o estado com a maior área do país. O Pará é o segundo.'),
];
