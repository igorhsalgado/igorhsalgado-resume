import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SiteContent } from '../content/model';
import { DownloadIcon } from '../shared/download-icon';

@Component({
  selector: 'section[app-hero]',
  imports: [DownloadIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'hero' },
  // Entrada única ao carregar: só CSS, roda também sem JavaScript e termina visível.
  styles: `
    .hero-c {
      animation: hero-in 300ms cubic-bezier(0.2, 0.7, 0.3, 1) backwards;
    }
    @keyframes hero-in {
      from {
        opacity: 0;
        transform: translateY(12px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .hero-c {
        animation: none;
      }
    }
  `,
  template: `
    @let c = content();
    <div class="wrap">
      <div class="hero-c">
        <div>
          <p class="kicker">{{ c.hero.kicker }}</p>
          <h1>{{ c.hero.name }}</h1>
          <p class="headline">{{ c.hero.headline }}</p>
          <p class="dek">{{ c.hero.dek }}</p>
          <p class="status-now">
            <span class="dot"></span><strong>{{ c.hero.statusLabel }}</strong> {{ c.hero.status }}
          </p>
          <div class="actions">
            <a class="btn pri" [href]="c.base + c.home + c.hero.primaryCta.href">{{ c.hero.primaryCta.label }}</a>
            @if (cvAvailable()) {
              <a class="btn cv" [href]="c.base + c.cvFile" [attr.download]="c.cvFile.split('/').pop()"><svg app-download-icon></svg>{{ c.ui.downloadCv }}</a>
            }
            <a class="btn" [href]="c.social.github">GitHub ↗</a>
            <a class="btn" [href]="c.social.linkedin">LinkedIn ↗</a>
          </div>
        </div>
        <img
          class="av-lg"
          [src]="c.base + 'img/avatar.jpg'"
          [alt]="c.hero.photoAlt"
          width="280"
          height="280"
          fetchpriority="high"
        />
      </div>
    </div>
  `,
})
export class Hero {
  readonly content = input.required<SiteContent>();
  readonly cvAvailable = input(false);
}
