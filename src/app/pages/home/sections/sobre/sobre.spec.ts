import { TestBed } from '@angular/core/testing';
import { Sobre } from './sobre';

describe('Sobre', () => {
  it('renderiza a seção #sobre com título', async () => {
    const fixture = TestBed.createComponent(Sobre);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('section#sobre')).toBeTruthy();
    expect(host.querySelector('h2')?.textContent).toBeTruthy();
  });

  it('mostra a experiência e a formação do Marcos', async () => {
    const fixture = TestBed.createComponent(Sobre);
    await fixture.whenStable();
    const texto = (fixture.nativeElement as HTMLElement).querySelector('.credenciais')?.textContent ?? '';

    expect(texto).toContain('40 anos');
    expect(texto).toContain('Restauração e Conservação de Bens Culturais');
    expect(texto).toContain('Unieuro');
    expect(texto).toContain('Filosofia');
  });
});
