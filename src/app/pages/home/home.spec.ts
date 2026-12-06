import { TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  it('monta as seções na ordem da página', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    const ids = [...host.querySelectorAll('section[id]')].map((s) => s.id);
    expect(ids).toEqual(['inicio', 'sobre', 'servicos', 'contato']);
  });
});
