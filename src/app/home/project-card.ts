import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Project } from '../content/model';

/** Estudo de caso de um projeto: ficha lateral e texto. */
@Component({
  selector: 'article[app-project-card]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'case', '[id]': 'project().id' },
  template: `
    @let p = project();
    <div class="case-meta">
      <span class="case-n">{{ p.number }} — {{ p.kind }}</span>
      <dl>
        @for (fact of p.facts; track fact.term) {
          <div>
            <dt>{{ fact.term }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        }
      </dl>
    </div>
    <div class="case-body">
      <h3>{{ p.name }}</h3>
      <p class="sub">{{ p.summary }}</p>
      @for (block of p.blocks; track block.heading; let first = $first) {
        <h4>{{ block.heading }}</h4>
        <p>{{ block.text }}</p>
        @if (first && p.note) {
          <blockquote class="pull">
            <span class="pull-label">{{ p.note.label }}</span>{{ p.note.text }}
          </blockquote>
        }
      }
      @if (p.live || p.privateSource) {
        <div class="case-links">
          @if (p.live) {
            <a class="btn pri" [href]="p.live.href">{{ p.live.label }}</a>
          }
          @if (p.privateSource) {
            <span class="priv">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4" />
                <path d="M5.5 7V5a2.5 2.5 0 015 0v2" fill="none" stroke="currentColor" stroke-width="1.4" />
              </svg>{{ privateLabel() }}
            </span>
          }
        </div>
      }
      @if (p.repo) {
        <p class="links"><a [href]="p.repo.href">{{ p.repo.label }}</a></p>
      }
    </div>
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly privateLabel = input('');
}
