import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroCarousel } from './hero-carousel';

describe('HeroCarousel', () => {
  let fixture: ComponentFixture<HeroCarousel>;
  let host: HTMLElement;

  const titulo = () => host.querySelector('h1')!.textContent!.trim();
  const secao = () => host.querySelector<HTMLElement>('section.hero')!;

  /** Simula um dedo indo de (x0, y0) até (x1, y1). */
  const arrastar = async (x0: number, y0: number, x1: number, y1: number) => {
    const ponto = (x: number, y: number) => [{ clientX: x, clientY: y }];
    secao().dispatchEvent(Object.assign(new Event('touchstart'), { touches: ponto(x0, y0) }));
    secao().dispatchEvent(Object.assign(new Event('touchmove'), { touches: ponto(x1, y1) }));
    secao().dispatchEvent(Object.assign(new Event('touchend'), { touches: [] }));
    await fixture.whenStable();
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(HeroCarousel);
    host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('arrastar para a esquerda mostra a próxima imagem', async () => {
    const primeiro = titulo();
    await arrastar(300, 200, 150, 205);
    expect(titulo()).not.toBe(primeiro);
  });

  it('arrastar para a direita na primeira imagem volta para a última', async () => {
    await arrastar(100, 200, 260, 200);
    expect(titulo()).toBe('Do ateliê ao altar');
  });

  it('arraste curto não troca a imagem', async () => {
    const primeiro = titulo();
    await arrastar(300, 200, 280, 200);
    expect(titulo()).toBe(primeiro);
  });

  it('gesto vertical (rolar a página) não troca a imagem', async () => {
    const primeiro = titulo();
    await arrastar(200, 400, 140, 100);
    expect(titulo()).toBe(primeiro);
  });
});
