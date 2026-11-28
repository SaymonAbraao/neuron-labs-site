import contraturnoVinho from './ativos/contraturno-vinho.webp?url';
import contraturnoCru from './ativos/contraturno-cru.webp?url';
import pontoCegoGrafite from './ativos/ponto-cego-grafite.webp?url';
import pontoCegoMusgo from './ativos/ponto-cego-musgo.webp?url';
import margemCru from './ativos/margem-cru.webp?url';
import margemAzul from './ativos/margem-azul.webp?url';

export const pecas = [
  {
    id: 'contraturno',
    nome: 'Contraturno',
    preco: 129,
    descricao: 'O sol atravessa as órbitas num desenho de traço gasto. Gola canelada, ombros caídos e malha encorpada.',
    cores: [
      { nome: 'Vinho', amostra: '#742729', foto: contraturnoVinho },
      { nome: 'Cru', amostra: '#ebdfc7', foto: contraturnoCru }
    ]
  },
  {
    id: 'ponto-cego',
    nome: 'Ponto Cego',
    preco: 119,
    descricao: 'Quadrados e linhas pontilhadas se desencontram na frente da peça. A modelagem é ampla, com mangas mais longas.',
    cores: [
      { nome: 'Grafite', amostra: '#373733', foto: pontoCegoGrafite },
      { nome: 'Musgo', amostra: '#797d64', foto: pontoCegoMusgo }
    ]
  },
  {
    id: 'margem',
    nome: 'Margem',
    preco: 119,
    descricao: 'Uma curva contínua abre espaço para linhas finas que lembram mapas. Camiseta de algodão com corte reto e caimento solto.',
    cores: [
      { nome: 'Cru', amostra: '#ebdfc7', foto: margemCru },
      { nome: 'Azul ardósia', amostra: '#536673', foto: margemAzul }
    ]
  }
] as const;

export const tamanhos = ['P', 'M', 'G', 'GG'] as const;

export const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
