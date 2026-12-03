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
import type { Category } from './game.ts';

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
};

export type Photo = (typeof photos)[keyof typeof photos];

export type Question = {
  category: Category;
  level: 'regular' | 'hard';
  prompt: string;
  answer: string;
  distractors: readonly [string, string, string];
  explanation: string;
  photo: Photo;
};

export const questions: readonly Question[] = [
  {
    category: 'Destinos', level: 'regular', photo: photos.iguacu,
    prompt: 'Se você cruzar a fronteira para ver as Cataratas do Iguaçu pelo outro lado, em que país vai estar?',
    answer: 'Argentina', distractors: ['Paraguai', 'Uruguai', 'Bolívia'],
    explanation: 'As quedas ficam entre Foz do Iguaçu, no Paraná, e Puerto Iguazú, na Argentina. O Paraguai é vizinho da região, mas não tem uma margem nas cataratas.',
  },
  {
    category: 'Destinos', level: 'regular', photo: photos.cristo,
    prompt: 'Para ver o Cristo Redentor de perto, a qual morro carioca você precisa subir?',
    answer: 'Corcovado', distractors: ['Morro da Urca', 'Pedra da Gávea', 'Pão de Açúcar'],
    explanation: 'O Cristo fica no alto do Corcovado, dentro do Parque Nacional da Tijuca. É lá que chega o trem que parte do Cosme Velho.',
  },
  {
    category: 'Destinos', level: 'regular', photo: photos.pelourinho,
    prompt: 'Em qual cidade dá para visitar o Pelourinho e depois descer pelo Elevador Lacerda?',
    answer: 'Salvador', distractors: ['Recife', 'São Luís', 'João Pessoa'],
    explanation: 'Os dois ficam no centro de Salvador. O Elevador Lacerda liga a Cidade Alta à Cidade Baixa, perto do Mercado Modelo.',
  },
  {
    category: 'Destinos', level: 'hard', photo: photos.pao,
    prompt: 'Saindo da Praia Vermelha, onde o bondinho faz a primeira parada antes de chegar ao Pão de Açúcar?',
    answer: 'Morro da Urca', distractors: ['Morro da Babilônia', 'Morro Dois Irmãos', 'Morro do Leme'],
    explanation: 'O trajeto tem dois trechos. O primeiro vai da Praia Vermelha ao Morro da Urca. O segundo segue até o Pão de Açúcar.',
  },
  {
    category: 'Destinos', level: 'hard', photo: photos.noronha,
    prompt: 'No mapa político, a que estado pertence Fernando de Noronha?',
    answer: 'Pernambuco', distractors: ['Rio Grande do Norte', 'Paraíba', 'Ceará'],
    explanation: 'Fernando de Noronha é um distrito estadual de Pernambuco, embora o arquipélago fique mais perto do litoral potiguar do que do pernambucano.',
  },
  {
    category: 'Destinos', level: 'hard', photo: photos.chapada,
    prompt: 'Em qual chapada você pode subir o Morro do Pai Inácio e visitar a Cachoeira da Fumaça?',
    answer: 'Chapada Diamantina', distractors: ['Chapada dos Veadeiros', 'Chapada dos Guimarães', 'Chapada das Mesas'],
    explanation: 'Os dois passeios ficam na Chapada Diamantina, no interior da Bahia. O Morro do Pai Inácio é conhecido pela vista das serras ao redor.',
  },
  {
    category: 'Natureza', level: 'regular', photo: photos.lencois,
    prompt: 'O que abastece a maior parte das lagoas que aparecem entre as dunas dos Lençóis Maranhenses?',
    answer: 'A água da chuva', distractors: ['A maré do Atlântico', 'As cheias do Rio Parnaíba', 'A água de nascentes termais'],
    explanation: 'A água das chuvas se acumula entre as dunas. Muitas dessas lagoas diminuem ou secam com a chegada da estação seca.',
  },
  {
    category: 'Natureza', level: 'regular', photo: photos.pantanal,
    prompt: 'Por que uma mesma paisagem no Pantanal pode parecer campo em um mês e lagoa em outro?',
    answer: 'Pelo ciclo anual de cheias e secas', distractors: ['Pela variação das marés', 'Pelo degelo sazonal das serras', 'Pela abertura de represas a cada estação'],
    explanation: 'O nível dos rios sobe e alaga a planície na época de cheia. Na seca, a água recua e expõe áreas que estavam submersas.',
  },
  {
    category: 'Natureza', level: 'regular', photo: photos.pampa,
    prompt: 'Qual bioma dá lugar aos campos que cobrem boa parte da metade sul do Rio Grande do Sul?',
    answer: 'Pampa', distractors: ['Cerrado', 'Caatinga', 'Pantanal'],
    explanation: 'No Brasil, o Pampa ocorre apenas no Rio Grande do Sul. Os campos de gramíneas são uma de suas paisagens mais características.',
  },
  {
    category: 'Natureza', level: 'hard', photo: photos.bonito,
    prompt: 'As rochas na região de Bonito favorecem a transparência de muitos rios. Que tipo de rocha predomina nesse terreno?',
    answer: 'Calcária', distractors: ['Granítica', 'Basáltica', 'Quartzítica'],
    explanation: 'A região de Bonito tem um relevo rico em rochas calcárias. Os processos ligados ao calcário ajudam a explicar a baixa quantidade de partículas em suspensão em muitos rios do destino.',
  },
  {
    category: 'Natureza', level: 'hard', photo: photos.mangue,
    prompt: 'Como se chama a formação do litoral que abriga caranguejos e árvores adaptadas à água salobra das marés?',
    answer: 'Manguezal', distractors: ['Restinga', 'Mata de araucárias', 'Campo rupestre'],
    explanation: 'Manguezais se desenvolvem em zonas de maré, muitas vezes onde o rio encontra o mar. São berçários para várias espécies de peixes e crustáceos.',
  },
  {
    category: 'Natureza', level: 'hard', photo: photos.pantanal,
    prompt: 'Além do Brasil, em que dois países se estende a planície do Pantanal?',
    answer: 'Bolívia e Paraguai', distractors: ['Argentina e Paraguai', 'Bolívia e Peru', 'Argentina e Uruguai'],
    explanation: 'A maior parte do Pantanal fica no Brasil, mas a planície alagável também alcança a Bolívia e o Paraguai.',
  },
  {
    category: 'Cultura', level: 'regular', photo: photos.saoJoao,
    prompt: 'Qual cidade paraibana tem no Parque do Povo um dos principais palcos de suas festas de São João?',
    answer: 'Campina Grande', distractors: ['João Pessoa', 'Patos', 'Sousa'],
    explanation: 'O Parque do Povo é o centro das festas juninas de Campina Grande, com quadrilhas, forró e comidas típicas.',
  },
  {
    category: 'Cultura', level: 'regular', photo: photos.frevo,
    prompt: 'Que dança de carnaval, com passos rápidos e sombrinhas coloridas, nasceu nas ruas de Recife e Olinda?',
    answer: 'Frevo', distractors: ['Carimbó', 'Jongo', 'Samba de roda'],
    explanation: 'O frevo se desenvolveu no carnaval pernambucano. Os passos acrobáticos e as sombrinhas fazem parte da sua identidade.',
  },
  {
    category: 'Cultura', level: 'regular', photo: photos.acaraje,
    prompt: 'Qual é o ingrediente base da massa do acarajé tradicional?',
    answer: 'Feijão-fradinho', distractors: ['Grão-de-bico', 'Farinha de mandioca', 'Milho branco'],
    explanation: 'A massa de feijão-fradinho é batida e frita no azeite de dendê. O ofício das baianas de acarajé é patrimônio cultural brasileiro.',
  },
  {
    category: 'Cultura', level: 'hard', photo: photos.teatro,
    prompt: 'Qual ciclo econômico ajudou a financiar a construção do Teatro Amazonas, inaugurado em Manaus em 1896?',
    answer: 'Ciclo da borracha', distractors: ['Ciclo do café', 'Ciclo do açúcar', 'Ciclo do ouro'],
    explanation: 'A exportação de borracha trouxe riqueza para Manaus no fim do século XIX. O Teatro Amazonas é um dos marcos desse período.',
  },
  {
    category: 'Cultura', level: 'hard', photo: photos.ouroPreto,
    prompt: 'Antes de receber o nome atual, como era conhecida a cidade histórica de Ouro Preto?',
    answer: 'Vila Rica', distractors: ['Arraial do Tijuco', 'Vila de São José del-Rei', 'Vila do Ribeirão do Carmo'],
    explanation: 'Ouro Preto foi chamada de Vila Rica durante a época colonial. O Arraial do Tijuco, por exemplo, deu origem a Diamantina.',
  },
  {
    category: 'Cultura', level: 'hard', photo: photos.capivara,
    prompt: 'O que deu à Serra da Capivara, no Piauí, destaque na história da ocupação humana das Américas?',
    answer: 'Sítios arqueológicos com pinturas rupestres', distractors: ['Cidades coloniais ligadas ao ciclo do ouro', 'Fortificações do período holandês', 'Ruínas de missões jesuíticas'],
    explanation: 'Os abrigos rochosos do parque conservam vestígios de ocupação humana e pinturas que retratam cenas de caça, dança e outros aspectos da vida de seus autores.',
  },
  {
    category: 'Geografia', level: 'regular', photo: photos.brasilia,
    prompt: 'De qual cidade a capital federal saiu quando Brasília foi inaugurada em 1960?',
    answer: 'Rio de Janeiro', distractors: ['Salvador', 'Belo Horizonte', 'Goiânia'],
    explanation: 'A capital federal passou do Rio de Janeiro para Brasília em 21 de abril de 1960. Salvador havia sido a primeira capital do Brasil colonial.',
  },
  {
    category: 'Geografia', level: 'regular', photo: photos.macapa,
    prompt: 'Em qual capital você pode visitar o Marco Zero e pisar sobre a linha do Equador?',
    answer: 'Macapá', distractors: ['Boa Vista', 'Belém', 'Manaus'],
    explanation: 'O monumento Marco Zero do Equador fica em Macapá, capital do Amapá, onde a linha passa pelo município.',
  },
  {
    category: 'Geografia', level: 'regular', photo: photos.vitoria,
    prompt: 'Qual destas capitais brasileiras tem seu centro histórico numa ilha?',
    answer: 'Vitória', distractors: ['Fortaleza', 'Natal', 'Maceió'],
    explanation: 'O núcleo de Vitória fica na Ilha de Vitória. O município inclui outras ilhas e também uma área continental.',
  },
  {
    category: 'Geografia', level: 'hard', photo: photos.livramento,
    prompt: 'Qual é o único estado brasileiro que faz fronteira com o Uruguai?',
    answer: 'Rio Grande do Sul', distractors: ['Santa Catarina', 'Paraná', 'Mato Grosso do Sul'],
    explanation: 'A fronteira com o Uruguai fica toda no Rio Grande do Sul. Santana do Livramento e a uruguaia Rivera são cidades vizinhas na divisa.',
  },
  {
    category: 'Geografia', level: 'hard', photo: photos.oiapoque,
    prompt: 'Em qual estado o Brasil faz fronteira terrestre com a França, por meio da Guiana Francesa?',
    answer: 'Amapá', distractors: ['Roraima', 'Pará', 'Amazonas'],
    explanation: 'O Amapá faz fronteira com a Guiana Francesa, território ultramarino da França. O rio Oiapoque marca parte dessa divisa.',
  },
  {
    category: 'Geografia', level: 'hard', photo: photos.boaVista,
    prompt: 'Qual destas capitais brasileiras está mais ao norte?',
    answer: 'Boa Vista', distractors: ['Macapá', 'Belém', 'Manaus'],
    explanation: 'Boa Vista fica no hemisfério norte. Macapá está junto à linha do Equador, enquanto Belém e Manaus ficam ao sul dela.',
  },
];
