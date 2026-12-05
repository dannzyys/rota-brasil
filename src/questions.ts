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
import curitiba from './assets/curitiba.jpg';
import floripa from './assets/floripa.jpg';
import itaipu from './assets/itaipu.jpg';
import lacerda from './assets/lacerda.jpg';
import { bank, extraQuestions } from './quiz-bank.ts';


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
  curitiba: { src: curitiba, title: 'Jardim Botânico', region: 'Curitiba, Paraná', alt: 'Estufa de vidro do Jardim Botânico de Curitiba' },
  floripa: { src: floripa, title: 'Ponte Hercílio Luz', region: 'Florianópolis, Santa Catarina', alt: 'Ponte Hercílio Luz sobre o mar em Florianópolis' },
  itaipu: { src: itaipu, title: 'Usina de Itaipu', region: 'Brasil e Paraguai', alt: 'Vista da barragem e do vertedouro da Usina de Itaipu' },
  lacerda: { src: lacerda, title: 'Elevador Lacerda', region: 'Salvador, Bahia', alt: 'Elevador Lacerda e a orla de Salvador' },
};

export type Photo = (typeof photos)[keyof typeof photos];
export const questions = [...bank, ...extraQuestions] as const;
