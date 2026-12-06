import { TestBed } from '@angular/core/testing';
import { Contato } from './contato';
import { CONTATO } from '../../../../contato';

describe('Contato', () => {
  it('tem o botão do WhatsApp e o número no WhatsApp', async () => {
    const fixture = TestBed.createComponent(Contato);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('section#contato')).toBeTruthy();
    expect(host.querySelector('.botao-whatsapp')?.getAttribute('href')).toBe(CONTATO.whatsapp);
    expect(host.querySelector(`a.link-icone[href="${CONTATO.whatsapp}"]`)?.textContent).toContain('99803-1971');
  });
});
