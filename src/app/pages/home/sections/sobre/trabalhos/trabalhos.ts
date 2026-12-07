import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { CONTATO } from '../../../../../contato';
import { Foto, TRABALHOS, Trabalho } from './trabalhos.data';

@Component({
  selector: 'app-trabalhos',
  styleUrl: './trabalhos.css',
  templateUrl: './trabalhos.html',
})
export class Trabalhos {
  protected readonly trabalhos = TRABALHOS;
  protected readonly contato = CONTATO;
  protected readonly atual = signal(0);

  private readonly escolhida = signal<Record<string, number>>({});
  private readonly trilho = viewChild.required<ElementRef<HTMLElement>>('trilho');

  private quadroAgendado = false;

  protected fotoAtual(t: Trabalho): Foto {
    return t.fotos[this.escolhida()[t.id] ?? 0];
  }

  protected indiceFoto(t: Trabalho): number {
    return this.escolhida()[t.id] ?? 0;
  }

  protected escolher(t: Trabalho, i: number): void {
    this.escolhida.update((atual) => ({ ...atual, [t.id]: i }));
  }

  protected anterior(): void {
    this.irPara(this.atual() - 1);
  }

  protected proximo(): void {
    this.irPara(this.atual() + 1);
  }

  protected irPara(indice: number): void {
    const alvo = Math.min(this.trabalhos.length - 1, Math.max(0, indice));
    const trilho = this.trilho().nativeElement;
    const cards = this.cards();
    if (!cards[alvo]) return;
    const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
    trilho.scrollTo({ left: cards[alvo].offsetLeft - cards[0].offsetLeft, behavior: reduzir ? 'auto' : 'smooth' });
    this.atual.set(alvo);
  }

  protected aoRolar(): void {
    if (this.quadroAgendado) return;
    this.quadroAgendado = true;
    requestAnimationFrame(() => {
      this.quadroAgendado = false;
      const cards = this.cards();
      if (cards.length < 2) return;
      const passo = cards[1].offsetLeft - cards[0].offsetLeft;
      const indice = Math.round(this.trilho().nativeElement.scrollLeft / passo);
      this.atual.set(Math.min(cards.length - 1, Math.max(0, indice)));
    });
  }

  protected teclado(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.proximo();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.anterior();
    }
  }

  private cards(): HTMLElement[] {
    return [...this.trilho().nativeElement.querySelectorAll<HTMLElement>('.trabalho')];
  }
}
