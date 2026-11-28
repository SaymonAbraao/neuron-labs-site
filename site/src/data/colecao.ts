import mesa from '../assets/mesa-arco.webp?url';
import mesaEscura from '../assets/mesa-arco-ebanizada.webp?url';
import banco from '../../estudos/ativos/banco-dobra.webp?url';
import bancoEscuro from '../assets/banco-dobra-ebanizado.webp?url';

export const colecao = [
  {
    nome: 'Mesa Arco',
    categoria: 'Mesa lateral',
    descricao: 'Um tampo redondo repousa sobre um arco de madeira. A abertura na base deixa a luz atravessar a peça.',
    detalhe: 'Encontro do tampo com a base em arco',
    recorte: '51% 41%',
    alt: 'Mesa de tampo circular e base vazada em arco',
    fotos: { Natural: mesa, Ebanizado: mesaEscura }
  },
  {
    nome: 'Banco Dobra',
    categoria: 'Banco',
    descricao: 'O assento faz uma curva entre duas bases que se cruzam. Os veios acompanham a dobra até o chão.',
    detalhe: 'Encaixe das duas bases sob o assento',
    recorte: '48% 48%',
    alt: 'Banco de assento curvo e duas bases entrelaçadas',
    fotos: { Natural: banco, Ebanizado: bancoEscuro }
  }
] as const;

export type Acabamento = keyof (typeof colecao)[number]['fotos'];
