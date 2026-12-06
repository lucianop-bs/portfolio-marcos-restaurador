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
});
