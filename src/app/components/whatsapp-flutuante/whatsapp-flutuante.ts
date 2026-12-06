import { Component, afterNextRender, signal } from '@angular/core';
import { CONTATO } from '../../contato';

@Component({
  selector: 'app-whatsapp-flutuante',
  styleUrl: './whatsapp-flutuante.css',
  templateUrl: './whatsapp-flutuante.html',
  host: {
    '[class.visivel]': 'visivel()',
    '(window:scroll)': 'atualizar()',
  },
})
export class WhatsappFlutuante {
  protected readonly link = CONTATO.whatsapp;
  protected readonly visivel = signal(false);

  constructor() {
    afterNextRender(() => this.atualizar());
  }

  protected atualizar(): void {
    const passouDaPrimeiraTela = window.scrollY > window.innerHeight * 0.6;
    const contato = document.getElementById('contato')?.getBoundingClientRect();
    const contatoNaTela = !!contato && contato.top < window.innerHeight * 0.75;
    this.visivel.set(passouDaPrimeiraTela && !contatoNaTela);
  }
}
