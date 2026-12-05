import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let fixture: ComponentFixture<Navbar>;
  let host: HTMLElement;

  const abertoNoDom = () => host.classList.contains('menu-aberto');
  const toggle = () => host.querySelector<HTMLButtonElement>('.nav-toggle')!;

  const clicar = async (el: HTMLElement) => {
    el.click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('starts with the menu closed', () => {
    expect(abertoNoDom()).toBe(false);
    expect(toggle().getAttribute('aria-expanded')).toBe('false');
  });

  it('opens and closes on the toggle button', async () => {
    await clicar(toggle());
    expect(abertoNoDom()).toBe(true);
    expect(toggle().getAttribute('aria-expanded')).toBe('true');

    await clicar(toggle());
    expect(abertoNoDom()).toBe(false);
  });

  it('closes when a nav link is clicked', async () => {
    await clicar(toggle());
    await clicar(host.querySelector<HTMLElement>('.nav-links a')!);
    expect(abertoNoDom()).toBe(false);
  });

  it('closes on backdrop click', async () => {
    await clicar(toggle());
    await clicar(host.querySelector<HTMLElement>('.nav-backdrop')!);
    expect(abertoNoDom()).toBe(false);
  });

  it('closes on Escape', async () => {
    await clicar(toggle());
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(abertoNoDom()).toBe(false);
  });

  it('does not cancel the click that closes it', async () => {
    await clicar(toggle());
    const link = host.querySelector<HTMLElement>('app-button-contato a')!;
    const evento = new MouseEvent('click', { bubbles: true, cancelable: true });
    link.dispatchEvent(evento);
    await fixture.whenStable();
    expect(evento.defaultPrevented).toBe(false);
  });
});
