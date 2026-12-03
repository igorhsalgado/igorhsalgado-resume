import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SiteContent } from '../content/model';

@Component({
  selector: 'section[app-about]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'sec', id: 'sobre' },
  template: `
    @let c = content();
    <div class="wrap two">
      <div class="sec-head">
        <p class="eyebrow">{{ c.ui.sectionLabel }} 01</p>
        <h2>{{ c.about.title }}</h2>
      </div>
      <div class="prose"><p>{{ c.about.text }}</p></div>
    </div>
  `,
})
export class About {
  readonly content = input.required<SiteContent>();
}
