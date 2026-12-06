import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

@Directive({ selector: '[appRevelar]' })
export class Revelar {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) return;
      el.classList.add('revelar');

      const observador = new IntersectionObserver(
        ([entrada]) => {
          if (!entrada.isIntersecting) return;
          el.classList.add('revelado');
          observador.disconnect();
        },
        { rootMargin: '0px 0px -10% 0px' },
      );
      observador.observe(el);
      destroyRef.onDestroy(() => observador.disconnect());
    });
  }
}
