import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Trabalhos } from './trabalhos';
import { TRABALHOS } from './trabalhos.data';

describe('Trabalhos', () => {
  let fixture: ComponentFixture<Trabalhos>;
  let host: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Trabalhos);
    host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('mostra um card para cada trabalho, com título', () => {
    const titulos = [...host.querySelectorAll('.trabalho .titulo')].map((t) => t.textContent!.trim());
    expect(titulos).toEqual(TRABALHOS.map((t) => t.titulo));
  });

  it('toda foto tem texto alternativo', () => {
    for (const t of TRABALHOS) {
      for (const foto of t.fotos) expect(foto.alt.length).toBeGreaterThan(10);
    }
  });

  it('começa no primeiro trabalho, com a seta "anterior" desabilitada', () => {
    const [anterior, proximo] = host.querySelectorAll<HTMLButtonElement>('.seta');
    expect(anterior.disabled).toBe(true);
    expect(proximo.disabled).toBe(false);
    expect(host.querySelector('.trabalho.ativo .titulo')?.textContent?.trim()).toBe(TRABALHOS[0].titulo);
  });

  it('clicar numa miniatura troca a foto principal do trabalho', async () => {
    const card = host.querySelector<HTMLElement>('.trabalho')!;
    const principal = () => card.querySelector<HTMLImageElement>('.foto-principal img')!.getAttribute('src');
    const primeira = principal();

    card.querySelectorAll<HTMLButtonElement>('.miniatura')[1].click();
    await fixture.whenStable();

    expect(principal()).not.toBe(primeira);
    expect(principal()).toBe(TRABALHOS[0].fotos[1].src);
  });
});
