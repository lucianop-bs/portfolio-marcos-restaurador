import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero-carousel',
  styleUrl: './hero-carousel.css',
  templateUrl: './hero-carousel.html',
})
export class HeroCarousel {
  protected readonly imagens = [
    {
      src: '/images/cristo-madeira-catedral.jpeg',
      alt: 'Restauração de Cristo em madeira',
      pos: 'top center',
      posMobile: '68% center',
      textoDireita: false,
      titulo: 'Restauração de arte sacra',
      descricao: 'Devolvemos a majestade a esculturas e imagens religiosas, preservando cada traço original com técnica e devoção.',
    },
    {
      src: '/images/athosbulcao-catedral.jpeg',
      alt: 'Instalação de painéis na catedral',
      pos: 'center 70%',
      posMobile: '64% center',
      textoDireita: false,
      titulo: 'Obras em patrimônios históricos',
      descricao: 'Atuamos na restauração e instalação de obras de arte em catedrais e espaços sagrados, unindo tradição e precisão.',
    },
    {
      src: '/images/cristo-madeira-catedral-1.jpeg',
      alt: 'Detalhe da restauração do Cristo',
      pos: 'top center',
      posMobile: '40% center',
      textoDireita: true,
      titulo: 'Cuidado em cada detalhe',
      descricao: 'Do rosto às mãos, cada detalhe é tratado com o respeito que a peça merece — restauração feita com alma.',
    },
    {
      src: '/images/athosbulcao-catedral-1.jpeg',
      alt: 'Instalação de painéis sacros',
      pos: 'center',
      posMobile: '5% center',
      textoDireita: true,
      titulo: 'Do ateliê ao altar',
      descricao: 'Painéis restaurados e instalados com excelência, devolvendo cor e vida ao patrimônio da fé.',
    },
  ];

  protected readonly indice = signal(0);
  protected readonly imagemAtual = computed(() => this.imagens[this.indice()]);
  /** Só o slide atual: o @for recria a imagem a cada troca, o que dispara a animação de entrada. */
  protected readonly slide = computed(() => [this.imagemAtual()]);
  /** Lado por onde o novo slide entra; null antes da primeira troca (carregamento sem animação). */
  protected readonly direcao = signal<'proxima' | 'anterior' | null>(null);
  /** Quanto o dedo já arrastou na horizontal (px); a imagem acompanha o gesto. */
  protected readonly arraste = signal(0);

  private toque: { x: number; y: number; horizontal: boolean | null } | null = null;

  protected proxima(): void {
    this.direcao.set('proxima');
    this.indice.update((i) => (i + 1) % this.imagens.length);
  }

  protected anterior(): void {
    this.direcao.set('anterior');
    this.indice.update((i) => (i - 1 + this.imagens.length) % this.imagens.length);
  }

  protected ir(n: number): void {
    if (n === this.indice()) return;
    this.direcao.set(n > this.indice() ? 'proxima' : 'anterior');
    this.indice.set(n);
  }

  protected inicioToque(e: TouchEvent): void {
    if (e.touches.length !== 1) return;
    this.toque = { x: e.touches[0].clientX, y: e.touches[0].clientY, horizontal: null };
  }

  protected movimentoToque(e: TouchEvent): void {
    if (!this.toque) return;
    const dx = e.touches[0].clientX - this.toque.x;
    const dy = e.touches[0].clientY - this.toque.y;

    // Decide uma única vez se o gesto é trocar de imagem (horizontal) ou rolar a página (vertical)
    if (this.toque.horizontal === null && Math.hypot(dx, dy) > 8) {
      this.toque.horizontal = Math.abs(dx) > Math.abs(dy);
    }
    if (this.toque.horizontal) this.arraste.set(dx);
  }

  protected fimToque(): void {
    const dx = this.arraste();
    this.toque = null;
    this.arraste.set(0);

    if (dx <= -LIMITE_ARRASTE) this.proxima();
    else if (dx >= LIMITE_ARRASTE) this.anterior();
  }
}

/** Distância mínima (px) que o dedo precisa arrastar para trocar de imagem. */
const LIMITE_ARRASTE = 50;
