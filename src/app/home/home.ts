import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, input } from '@angular/core';
import { SiteContent } from '../content/model';
import { CV_AVAILABLE } from '../content/cv-availability';
import { About } from './about';
import { ContactBar } from './contact-bar';
import { ExperienceTimeline } from './experience-timeline';
import { Footer } from '../layout/footer';
import { Header } from '../layout/header';
import { Hero } from './hero';
import { ProjectCard } from './project-card';
import { StackGroups } from './stack-groups';
import { Seo } from '../shared/seo';
import { handleInPageAnchor } from '../shared/in-page-anchor';
import { Reveal } from '../shared/reveal';

/** A página inteira, num idioma. O conteúdo vem da rota (data.content). */
@Component({
  selector: 'app-home',
  imports: [
    Header,
    Hero,
    About,
    ProjectCard,
    ExperienceTimeline,
    StackGroups,
    ContactBar,
    Footer,
    Reveal,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(click)': 'onClick($event)' },
  template: `
    @let c = content();
    <a class="skip" [href]="c.base + c.home + '#conteudo'">{{ c.ui.skipToContent }}</a>
    <header app-header [content]="c"></header>
    <main id="conteudo">
      <section app-hero [content]="c" [cvAvailable]="cvAvailable()"></section>

      <nav class="toc toc2" [attr.aria-label]="c.projectIndexLabel">
        <div class="wrap">
          <ol>
            @for (p of c.projects.items; track p.id) {
              <li>
                <a [href]="c.base + c.home + '#' + p.id">
                  <span class="n">{{ p.number }}</span><span class="t">{{ p.name }}</span><span class="s">{{ p.kind }}</span>
                </a>
              </li>
            }
          </ol>
        </div>
      </nav>

      <section app-about [content]="c"></section>

      <section class="sec" id="projetos">
        <div class="wrap">
          <div class="sec-head" appReveal>
            <p class="eyebrow">{{ c.ui.sectionLabel }} 02</p>
            <h2>{{ c.projects.title }}</h2>
            <span class="sec-aside">{{ c.projects.aside }}</span>
          </div>
          @for (p of c.projects.items; track p.id) {
            <article
              app-project-card
              appReveal
              [project]="p"
              [privateLabel]="c.ui.privateSource"
            ></article>
          }
        </div>
      </section>

      <section class="sec" id="experiencia">
        <div class="wrap">
          <div class="sec-head" appReveal>
            <p class="eyebrow">{{ c.ui.sectionLabel }} 03</p>
            <h2>{{ c.experience.title }}</h2>
            <span class="sec-aside">{{ c.experience.aside }}</span>
          </div>
          <ol app-experience-timeline [items]="c.experience.items"></ol>
        </div>
      </section>

      <section class="sec" id="stack">
        <div class="wrap">
          <div class="sec-head" appReveal>
            <p class="eyebrow">{{ c.ui.sectionLabel }} 04</p>
            <h2>{{ c.stack.title }}</h2>
          </div>
          <dl app-stack-groups appReveal [groups]="c.stack.groups"></dl>
        </div>
      </section>

      <section app-contact-bar [content]="c" [cvAvailable]="cvAvailable()"></section>
    </main>
    <footer app-footer [content]="c"></footer>
  `,
})
export class Home implements OnInit {
  readonly content = input.required<SiteContent>();
  protected readonly cvAvailable = computed(() => CV_AVAILABLE[this.content().lang]);
  private readonly seo = inject(Seo);
  private readonly doc = inject(DOCUMENT);

  ngOnInit(): void {
    this.seo.apply(this.content());
  }

  protected onClick(event: MouseEvent): void {
    handleInPageAnchor(event, this.doc);
  }
}
