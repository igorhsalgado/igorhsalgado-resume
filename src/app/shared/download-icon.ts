import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Ícone de download usado nos botões "Baixar CV". */
@Component({
  selector: 'svg[app-download-icon]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { viewBox: '0 0 16 16', 'aria-hidden': 'true' },
  template: `<svg:path
    d="M8 2v8m0 0l-3-3m3 3l3-3M3 13h10"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
  />`,
})
export class DownloadIcon {}
