import { Component, afterNextRender, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonContato } from '../button-contato/button-contato';
import { CONTATO } from '../../contato';

@Component({
  imports: [RouterLink, ButtonContato],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
  host: {
    '[class.menu-aberto]': 'aberto()',
    '[class.sobre-foto]': 'secaoAtual() === "inicio"',
    '[class.sobre-escura]': 'sobreEscura()',
    '(document:keydown.escape)': 'fechar()',
    '(window:scroll)': 'agendarAtualizacao()',
    '(window:resize)': 'agendarAtualizacao()',
  },
})
export class Navbar {
  protected readonly links = [
    { id: 'inicio', texto: 'Home' },
    { id: 'sobre', texto: 'Sobre' },
    { id: 'servicos', texto: 'Serviços' },
    { id: 'contato', texto: 'Contato' },
  ];

  protected readonly contato = CONTATO;
  protected readonly aberto = signal(false);
  protected readonly secaoAtual = signal('inicio');
  protected readonly sobreEscura = signal(false);

  private quadroAgendado = false;

  constructor() {
    afterNextRender(() => this.atualizar());
  }

  protected alternar(): void {
    this.aberto.update((estado) => !estado);
  }

  protected fechar(): void {
    this.aberto.set(false);
  }

  protected agendarAtualizacao(): void {
    if (this.quadroAgendado) return;
    this.quadroAgendado = true;
    requestAnimationFrame(() => {
      this.quadroAgendado = false;
      this.atualizar();
    });
  }

  private atualizar(): void {
    const navbar = document.querySelector('app-navbar .navbar');
    if (!navbar) return;
    const linha = navbar.getBoundingClientRect().bottom + 1;

    for (const secao of document.querySelectorAll<HTMLElement>('section[id]')) {
      const { top, bottom } = secao.getBoundingClientRect();
      if (top <= linha && bottom > linha) {
        this.secaoAtual.set(secao.id);
        this.sobreEscura.set(secao.classList.contains('section--escura'));
        return;
      }
    }
  }
}
