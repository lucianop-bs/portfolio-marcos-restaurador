import { Component, signal } from '@angular/core';
import { Revelar } from '../../../../components/revelar/revelar';

interface Servico {
  titulo: string;
  descricao: string;
  itens: string[];
  fotos: Foto[];
}

interface Foto {
  src: string;
  alt: string;
  pos?: string;
}

const MAX_FOTOS = 4;

const INCLINACAO_MAX = 4;

@Component({
  imports: [Revelar],
  selector: 'app-servicos',
  styleUrl: './servicos.css',
  templateUrl: './servicos.html',
})
export class Servicos {
  protected readonly maxFotos = MAX_FOTOS;
  protected readonly fundo = signal<Record<string, number>>({});

  protected fotoDoFundo(s: Servico): Foto {
    return s.fotos[this.fundo()[s.titulo] ?? 0];
  }

  protected mostrarNoFundo(s: Servico, i: number): void {
    this.fundo.update((atual) => ({ ...atual, [s.titulo]: i }));
  }

  protected readonly servicos: Servico[] = [
    {
      titulo: 'Arte sacra',
      descricao: 'Imagens em madeira, gesso e marfim recompostas com respeito à forma e à pintura originais.',
      itens: ['Recomposição de partes quebradas', 'Reintegração da pintura', 'Limpeza e consolidação'],
      fotos: [
        { src: '/images/menino-jesus-depois.webp', alt: 'Menino Jesus restaurado', pos: 'center 30%' },
        { src: '/images/10-pieta-sob-cupula.webp', alt: 'Pietà sob redoma de vidro' },
        { src: '/images/11-crucifixo-marfim-jacaranda.webp', alt: 'Crucifixo em marfim e jacarandá', pos: 'center 25%' },
        { src: '/images/cristo-madeira-catedral.jpeg', alt: 'Cristo em madeira na catedral', pos: 'center 30%' },
      ],
    },
    {
      titulo: 'Patrimônio histórico',
      descricao: 'Igrejas, catedrais e capelas: da fachada ao altar, em obras acompanhadas de perto.',
      itens: ['Fachadas e telhados', 'Altares e retábulos', 'Instalação de painéis e obras'],
      fotos: [
        { src: '/images/igreja-rosario-depois.jpg', alt: 'Igreja do Rosário restaurada' },
        { src: '/images/igreja-rosario-obra.jpg', alt: 'Obra no telhado da Igreja do Rosário' },
        { src: '/images/igreja-rosario-altar.jpg', alt: 'Altar da Igreja do Rosário' },
        { src: '/images/athosbulcao-catedral.jpeg', alt: 'Instalação de painéis na catedral', pos: '70% center' },
      ],
    },
    {
      titulo: 'Pinturas e painéis',
      descricao: 'Telas, painéis e oratórios pintados voltam a mostrar cor e desenho.',
      itens: ['Higienização e tratamento de fungos', 'Remoção de verniz escurecido', 'Retoque e proteção'],
      fotos: [
        { src: '/images/oratorio-antes-depois.webp', alt: 'Pintura do oratório antes e depois', pos: '30% center' },
        { src: '/images/08-quadro-higienizacao-fungos.webp', alt: 'Quadro durante a higienização de fungos' },
        { src: '/images/athosbulcao-catedral-1.jpeg', alt: 'Painel sacro sendo instalado', pos: '25% center' },
      ],
    },
    {
      titulo: 'Ouro, prata e bronze',
      descricao: 'Esculturas e peças em metal tratadas para recuperar o brilho e frear a corrosão.',
      itens: ['Limpeza de oxidação', 'Tratamento de corrosão', 'Proteção final'],
      fotos: [
        { src: '/images/16-marcos-estatua-bronze-mercurio.webp', alt: 'Escultura de Mercúrio em bronze', pos: 'center 20%' },
        { src: '/images/12-imagem-prata-corpo-inteiro.webp', alt: 'Imagem sacra em prata', pos: 'center 30%' },
        { src: '/images/14-imagem-prata-verso.webp', alt: 'Verso da imagem em prata' },
        { src: '/images/17-estatua-bronze-detalhe.webp', alt: 'Marcos ao lado da escultura em bronze' },
      ],
    },
    {
      titulo: 'Talha e douramento',
      descricao: 'Bases, molduras e ornamentos em talha dourada recuperados nos mínimos detalhes.',
      itens: ['Recomposição de ornamentos', 'Douramento', 'Integração ao conjunto original'],
      fotos: [
        { src: '/images/13-imagem-prata-detalhe-base.webp', alt: 'Base em talha dourada' },
        { src: '/images/15-imagem-prata-outra-vista.webp', alt: 'Imagem sobre base em talha dourada', pos: 'center 80%' },
        { src: '/images/menino-jesus-base-antes.webp', alt: 'Pedestal danificado antes da restauração' },
      ],
    },
    {
      titulo: 'Móveis e marcenaria',
      descricao: 'Móveis antigos restaurados e peças sob medida, feitas à mão do desenho ao acabamento.',
      itens: ['Restauração estrutural', 'Peças sob medida', 'Tingimento, verniz e polimento'],
      fotos: [
        { src: '/images/oratorio.webp', alt: 'Oratório de madeira pintado' },
      ],
    },
  ];

  protected mover(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    const card = e.currentTarget as HTMLElement;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--rx', `${((0.5 - y) * INCLINACAO_MAX).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${((x - 0.5) * INCLINACAO_MAX).toFixed(2)}deg`);
    card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
  }

  protected soltar(e: PointerEvent): void {
    const card = e.currentTarget as HTMLElement;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  }
}
