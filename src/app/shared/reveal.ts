import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, ElementRef, afterNextRender, inject, signal } from '@angular/core';

/**
 * Faz o elemento aparecer (fade + leve translate) quando entra na tela ao rolar.
 *
 * O HTML pré-renderizado sai sem nenhuma classe: sem JavaScript, tudo fica
 * visível. Só no navegador (afterNextRender) o elemento recebe `rv-ready`
 * (escondido, pronto para animar) e, ao entrar na tela, `rv-in`. O que já está
 * na tela (ou acima dela) ao carregar fica como está, para não piscar. Com
 * prefers-reduced-motion: reduce, a diretiva não faz nada. Os estilos ficam em
 * styles.css (classes `rv-ready` e `rv-in`).
 */
@Directive({
  selector: '[appReveal]',
  host: { '[class.rv-ready]': 'ready()', '[class.rv-in]': 'shown()' },
})
export class Reveal {
  protected readonly ready = signal(false);
  protected readonly shown = signal(false);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const view = inject(DOCUMENT).defaultView;
    let observer: IntersectionObserver | undefined;
    inject(DestroyRef).onDestroy(() => observer?.disconnect());

    afterNextRender(() => {
      if (!view || !('IntersectionObserver' in view)) return;
      if (view.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      // Já na tela (ou acima dela) ao carregar: fica visível, sem animação.
      if (el.getBoundingClientRect().top < view.innerHeight) return;

      this.ready.set(true);
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          this.shown.set(true);
          observer?.disconnect();
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      observer.observe(el);
    });
  }
}
