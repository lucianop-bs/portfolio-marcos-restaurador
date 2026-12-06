import { Component, ElementRef, afterNextRender, computed, signal, viewChild } from '@angular/core';
import { CONTATO } from '../../../../../contato';
import { Foto, TRABALHOS, Trabalho } from './trabalhos.data';

@Component({
  selector: 'app-trabalhos',
  styleUrl: './trabalhos.css',
  templateUrl: './trabalhos.html',
  host: {
    '(window:scroll)': 'agendar()',
    '(window:resize)': 'agendar(true)',
  },
})
export class Trabalhos {
  protected readonly trabalhos = TRABALHOS;
  protected readonly contato = CONTATO;

  protected readonly pinado = signal(false);
  protected readonly alturaTotal = signal<number | null>(null);
  protected readonly progresso = signal(0);
  private readonly passo = signal(0);

  private readonly posicao = computed(() => this.progresso() * (this.trabalhos.length - 1));
  protected readonly atual = computed(() => Math.round(this.posicao()));

  protected readonly deslocamento = computed(() => {
    const pos = this.posicao();
    const inteiro = Math.floor(pos);
    const fracao = pos - inteiro;
    const t = Math.min(1, Math.max(0, (fracao - PAUSA) / (1 - 2 * PAUSA)));
    const suave = t * t * (3 - 2 * t);
    return -(inteiro + suave) * this.passo();
  });

  private readonly escolhida = signal<Record<string, number>>({});

  private readonly bloco = viewChild.required<ElementRef<HTMLElement>>('bloco');
  private readonly trilho = viewChild.required<ElementRef<HTMLElement>>('trilho');

  private quadroAgendado = false;
  private precisaMedir = false;

  constructor() {
    afterNextRender(() => {
      const telaGrande = matchMedia('(width >= 48em) and (prefers-reduced-motion: no-preference)');
      const aplicar = () => {
        this.pinado.set(telaGrande.matches);
        if (telaGrande.matches) {
          requestAnimationFrame(() => this.medir());
        } else {
          this.alturaTotal.set(null);
          this.aoArrastar();
        }
      };
      telaGrande.addEventListener('change', aplicar);
      aplicar();
    });
  }

  protected aoArrastar(): void {
    if (this.pinado()) return;
    const trilho = this.trilho().nativeElement;
    const total = trilho.scrollWidth - trilho.clientWidth;
    this.progresso.set(total > 0 ? Math.min(1, Math.max(0, trilho.scrollLeft / total)) : 0);
  }

  protected fotoAtual(t: Trabalho): Foto {
    return t.fotos[this.escolhida()[t.id] ?? 0];
  }

  protected indiceFoto(t: Trabalho): number {
    return this.escolhida()[t.id] ?? 0;
  }

  protected escolher(t: Trabalho, i: number): void {
    this.escolhida.update((atual) => ({ ...atual, [t.id]: i }));
  }

  protected agendar(remedir = false): void {
    if (!this.pinado()) return;
    this.precisaMedir ||= remedir;
    if (this.quadroAgendado) return;
    this.quadroAgendado = true;
    requestAnimationFrame(() => {
      this.quadroAgendado = false;
      if (this.precisaMedir) {
        this.precisaMedir = false;
        this.medir();
      } else {
        this.acompanharRolagem();
      }
    });
  }

  private medir(): void {
    const [primeiro, segundo] = this.trilho().nativeElement.querySelectorAll<HTMLElement>('.trabalho');
    this.passo.set(segundo ? segundo.offsetLeft - primeiro.offsetLeft : 0);
    this.alturaTotal.set(window.innerHeight - this.alturaNavbar() + this.rolagemNecessaria());
    this.acompanharRolagem();
  }

  private rolagemNecessaria(): number {
    return (this.trabalhos.length - 1) * this.passo() * ROLAGEM_POR_PX;
  }

  private acompanharRolagem(): void {
    const total = this.rolagemNecessaria();
    if (total === 0) return;
    const topo = this.bloco().nativeElement.getBoundingClientRect().top;
    const p = (this.alturaNavbar() - topo) / total;
    this.progresso.set(Math.min(1, Math.max(0, p)));
  }

  private alturaNavbar(): number {
    return document.querySelector<HTMLElement>('app-navbar .navbar')?.offsetHeight ?? 0;
  }
}

const PAUSA = 0.2;
const ROLAGEM_POR_PX = 1;
