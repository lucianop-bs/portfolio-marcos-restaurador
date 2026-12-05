import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ButtonContato } from '../button-contato/button-contato';

@Component({
  imports: [RouterLink, ButtonContato],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
  host: {
    '[class.menu-aberto]': 'aberto()',
    '(document:keydown.escape)': 'fechar()',
  },
})
export class Navbar {
  protected readonly aberto = signal(false);
  protected readonly fragmento = toSignal(inject(ActivatedRoute).fragment, { initialValue: 'inicio' });

  protected alternar(): void {
    this.aberto.update((estado) => !estado);
  }

  protected fechar(): void {
    this.aberto.set(false);
  }
}
