import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SiteContent } from '../content/model';

@Component({
  selector: 'footer[app-footer]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'foot' },
  template: `
    @let c = content();
    @let f = c.footer;
    <div class="wrap foot-in">
      <span>{{ f.copyright }}</span>
      <span>{{ f.builtWith }} · <a [href]="c.base + f.c1.href">{{ f.c1.label }}</a></span>
    </div>
  `,
})
export class Footer {
  readonly content = input.required<SiteContent>();
}
