import { ChangeDetectionStrategy, Component, DestroyRef, inject, input, signal } from '@angular/core';
import { SiteContent } from '../content/model';
import { DownloadIcon } from '../shared/download-icon';
import { Reveal } from '../shared/reveal';

/** Faixa de contato: e-mail (com botão copiar), CV, GitHub e LinkedIn. */
@Component({
  selector: 'section[app-contact-bar]',
  imports: [DownloadIcon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'sec contact', id: 'contato' },
  template: `
    @let c = content();
    <div class="wrap">
      <h2 class="sr">{{ c.contact.title }}</h2>
      <div class="contact-box" appReveal>
        <div class="cb-left">
          <span class="cb-label">{{ c.contact.label }}</span>
          <a class="cb-mail" [href]="'mailto:' + c.contact.email">{{ c.contact.email }}</a>
          <button class="copy js-only" type="button" (click)="copy(c.contact.email)">
            <span aria-live="polite">{{ copied() ? c.ui.copied : c.ui.copy }}</span>
          </button>
        </div>
        <div class="cb-icons">
          @if (cvAvailable()) {
            <a class="cv-link" [href]="c.base + c.cvFile" [attr.download]="c.cvFile.split('/').pop()"><svg app-download-icon></svg>{{ c.ui.downloadCv }}</a>
          }
          <a [href]="c.social.github">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>GitHub
          </a>
          <a [href]="c.social.linkedin">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path fill="currentColor" d="M0 1.15C0 .52.53 0 1.18 0h13.64C15.47 0 16 .52 16 1.15v13.7c0 .63-.53 1.15-1.18 1.15H1.18C.53 16 0 15.48 0 14.85V1.15zM4.94 13.4V6.17h-2.4v7.23h2.4zM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.25-1.34-1.25-.82 0-1.36.54-1.36 1.25 0 .7.52 1.25 1.33 1.25h.01zM8.66 13.4V9.36c0-.22.02-.43.08-.59.17-.43.57-.88 1.23-.88.87 0 1.22.66 1.22 1.63v3.88h2.4V9.26c0-2.22-1.18-3.25-2.76-3.25-1.27 0-1.84.7-2.16 1.2v.02h-.02l.02-.02V6.17h-2.4c.03.68 0 7.23 0 7.23h2.4z" />
            </svg>LinkedIn
          </a>
        </div>
      </div>
    </div>
  `,
})
export class ContactBar {
  readonly content = input.required<SiteContent>();
  readonly cvAvailable = input(false);
  protected readonly copied = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected async copy(email: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(email);
      this.copied.set(true);
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.copied.set(false), 1800);
    } catch {
      // Sem permissão de área de transferência: o link mailto continua disponível.
    }
  }
}
