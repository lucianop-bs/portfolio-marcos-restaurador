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
      textoDireita: false,
      titulo: 'Restauração de arte sacra',
      descricao: 'Devolvemos a majestade a esculturas e imagens religiosas, preservando cada traço original com técnica e devoção.',
    },
    {
      src: '/images/athosbulcao-catedral.jpeg',
      alt: 'Instalação de painéis na catedral',
      pos: 'center 70%',
      textoDireita: false,
      titulo: 'Obras em patrimônios históricos',
      descricao: 'Atuamos na restauração e instalação de obras de arte em catedrais e espaços sagrados, unindo tradição e precisão.',
    },
    {
      src: '/images/cristo-madeira-catedral-1.jpeg',
      alt: 'Detalhe da restauração do Cristo',
      pos: 'top center',
      textoDireita: true,
      titulo: 'Cuidado em cada detalhe',
      descricao: 'Do rosto às mãos, cada detalhe é tratado com o respeito que a peça merece — restauração feita com alma.',
    },
    {
      src: '/images/athosbulcao-catedral-1.jpeg',
      alt: 'Instalação de painéis sacros',
      pos: 'center',
      textoDireita: true,
      titulo: 'Do ateliê ao altar',
      descricao: 'Painéis restaurados e instalados com excelência, devolvendo cor e vida ao patrimônio da fé.',
    },
  ];

  protected readonly indice = signal(0);
  protected readonly imagemAtual = computed(() => this.imagens[this.indice()]);

  protected proxima(): void {
    this.indice.update((i) => (i + 1) % this.imagens.length);
  }

  protected anterior(): void {
    this.indice.update((i) => (i - 1 + this.imagens.length) % this.imagens.length);
  }

  protected ir(n: number): void {
    this.indice.set(n);
  }
}
