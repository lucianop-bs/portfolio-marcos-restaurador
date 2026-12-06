import { TestBed } from '@angular/core/testing';
import { Servicos } from './servicos';

describe('Servicos', () => {
  it('renderiza a seção #servicos com título', async () => {
    const fixture = TestBed.createComponent(Servicos);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('section#servicos')).toBeTruthy();
    expect(host.querySelector('h2')?.textContent).toBeTruthy();
  });
});
