import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StackGroup } from '../content/model';

@Component({
  selector: 'dl[app-stack-groups]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'stack' },
  template: `
    @for (group of groups(); track group.label) {
      <div class="srow">
        <dt>{{ group.label }}</dt>
        <dd>
          <ul class="chips">
            @for (item of group.items; track item) {
              <li class="chip">{{ item }}</li>
            }
          </ul>
        </dd>
      </div>
    }
  `,
})
export class StackGroups {
  readonly groups = input.required<StackGroup[]>();
}
