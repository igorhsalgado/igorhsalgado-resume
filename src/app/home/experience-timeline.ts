import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TimelineItem } from '../content/model';
import { Reveal } from '../shared/reveal';

/**
 * Linha do tempo de trabalho e formação, mais recente primeiro. Cada item
 * aparece ao rolar (appReveal) e o trecho da linha vertical se desenha de cima
 * para baixo (estilos em styles.css).
 */
@Component({
  selector: 'ol[app-experience-timeline]',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'traj' },
  template: `
    @for (item of items(); track $index) {
      @if (item.type === 'work') {
        <li class="t-item work" appReveal>
          <span class="t-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="7" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
              <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18" fill="none" stroke="currentColor" stroke-width="1.8" />
            </svg>
          </span>
          <div class="t-body">
            <span class="t-kind">{{ item.kind }}</span>
            <h3>{{ item.org }}</h3>
            <p class="co-meta">{{ item.meta }}</p>
            <ol class="roles">
              @for (role of item.roles; track role.title) {
                <li class="role" [class.now]="role.current">
                  <h4>{{ role.title }}</h4>
                  <p class="r-meta">{{ role.meta }}</p>
                  <ul>
                    @for (bullet of role.bullets; track $index) {
                      <li>{{ bullet }}</li>
                    }
                  </ul>
                  <ul class="tags">
                    @for (tag of role.tags; track tag) {
                      <li>{{ tag }}</li>
                    }
                  </ul>
                </li>
              }
            </ol>
          </div>
        </li>
      } @else {
        <li class="t-item is-edu" appReveal>
          <span class="t-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M2 9l10-5 10 5-10 5L2 9z" />
              <path fill="none" stroke="currentColor" stroke-width="1.8" d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6" />
            </svg>
          </span>
          <div class="t-body">
            <span class="t-kind">{{ item.kind }}</span>
            <div class="edu-card">
              <div>
                <h3>{{ item.course }}</h3>
                <p class="co-meta">{{ item.meta }}</p>
              </div>
              <span class="ongoing">{{ item.status }}</span>
            </div>
          </div>
        </li>
      }
    }
  `,
})
export class ExperienceTimeline {
  readonly items = input.required<TimelineItem[]>();
}
