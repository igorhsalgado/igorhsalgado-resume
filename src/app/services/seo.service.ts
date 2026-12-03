import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SiteContent } from '../content/model';
import { EN } from '../content/en';
import { PT } from '../content/pt';
import { SITE_NAME, SITE_URL } from '../content/shared';

/** Title, description, canonical, hreflang, Open Graph e Twitter card por idioma. Roda no prerender. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  apply(content: SiteContent): void {
    const { seo } = content;
    const url = SITE_URL + seo.path;
    const image = SITE_URL + 'og.png';

    this.doc.documentElement.lang = content.htmlLang;
    this.title.setTitle(seo.title);

    const names: Record<string, string> = {
      description: seo.description,
      author: SITE_NAME,
      'twitter:card': 'summary_large_image',
      'twitter:title': seo.title,
      'twitter:description': seo.description,
      'twitter:image': image,
      'twitter:image:alt': seo.ogImageAlt,
    };
    for (const [name, value] of Object.entries(names)) {
      this.meta.updateTag({ name, content: value });
    }

    const properties: Record<string, string> = {
      'og:type': 'website',
      'og:site_name': SITE_NAME,
      'og:locale': seo.ogLocale,
      'og:locale:alternate': seo.ogLocaleAlternate,
      'og:title': seo.title,
      'og:description': seo.description,
      'og:url': url,
      'og:image': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': seo.ogImageAlt,
    };
    for (const [property, value] of Object.entries(properties)) {
      this.meta.updateTag({ property, content: value });
    }

    this.setLink('link[rel="canonical"]', { rel: 'canonical', href: url });
    const alternates: [string, string][] = [
      [PT.htmlLang, SITE_URL + PT.seo.path],
      [EN.htmlLang, SITE_URL + EN.seo.path],
      ['x-default', SITE_URL + PT.seo.path],
    ];
    for (const [hreflang, href] of alternates) {
      this.setLink(`link[rel="alternate"][hreflang="${hreflang}"]`, { rel: 'alternate', hreflang, href });
    }
  }

  private setLink(selector: string, attrs: Record<string, string>): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.doc.createElement('link');
      this.doc.head.appendChild(link);
    }
    for (const [key, value] of Object.entries(attrs)) link.setAttribute(key, value);
  }
}
