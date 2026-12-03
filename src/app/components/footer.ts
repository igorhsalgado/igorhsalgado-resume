import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SiteContent } from '../content/model';

@Component({
  selector: 'footer[app-footer]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'foot' },
  template: `
    @let f = content().footer;
    <div class="wrap foot-in">
      <span>{{ f.copyright }}</span>
      <span>{{ f.builtWith }}</span>
    </div>
  `,
})
export class Footer {
  readonly content = input.required<SiteContent>();
}
