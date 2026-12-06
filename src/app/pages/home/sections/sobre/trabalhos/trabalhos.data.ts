export interface Foto {
  src: string;
  alt: string;
  etiqueta?: string;
  pos?: string;
}

export interface Trabalho {
  id: string;
  titulo: string;
  detalhe: string;
  descricao: string;
  fotos: Foto[];
}

const img = (arquivo: string) => `/images/${arquivo}`;

export const TRABALHOS: Trabalho[] = [
  {
    id: 'igreja-rosario',
    titulo: 'Igreja do Rosário',
    detalhe: 'Luziânia · Goiás',
    descricao:
      'Restauração da igreja histórica, do telhado à fachada e ao altar, em obra com patrocínio da Petrobras.',
    fotos: [
      { src: img('igreja-rosario-depois.jpg'), alt: 'Fachada da Igreja do Rosário restaurada, com portas azuis', etiqueta: 'Depois' },
      { src: img('igreja-rosario-antes.jpg'), alt: 'Fachada da Igreja do Rosário descascada, com a placa da obra', etiqueta: 'Antes' },
      { src: img('igreja-rosario-obra.jpg'), alt: 'Andaimes e trabalho no telhado da igreja', etiqueta: 'Durante a obra' },
      { src: img('igreja-rosario-altar.jpg'), alt: 'Altar interno da Igreja do Rosário' },
    ],
  },
  {
    id: 'menino-jesus',
    titulo: 'Menino Jesus',
    detalhe: 'Imagem sacra',
    descricao:
      'A peça chegou quebrada e com a base danificada. Cada parte foi recomposta até a imagem voltar ao pedestal.',
    fotos: [
      { src: img('menino-jesus-depois.webp'), alt: 'Imagem do Menino Jesus restaurada sobre o pedestal', etiqueta: 'Depois', pos: 'center 30%' },
      { src: img('menino-jesus-antes.webp'), alt: 'Imagem do Menino Jesus desmontada, antes da restauração', etiqueta: 'Antes' },
      { src: img('menino-jesus-base-antes.webp'), alt: 'Base da imagem danificada, antes da restauração', etiqueta: 'Antes' },
    ],
  },
  {
    id: 'bronze',
    titulo: 'Escultura em bronze',
    detalhe: 'Mercúrio',
    descricao: 'Restauração de escultura em bronze instalada em área externa.',
    fotos: [
      { src: img('17-estatua-bronze-detalhe.webp'), alt: 'Marcos ao lado da escultura de Mercúrio em bronze restaurada' },
      { src: img('16-marcos-estatua-bronze-mercurio.webp'), alt: 'Escultura de Mercúrio em bronze sentado sobre a rocha' },
    ],
  },
];
