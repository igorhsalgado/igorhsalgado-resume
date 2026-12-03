import { PlatformLocation } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EN } from './content/en';
import { PT } from './content/pt';
import { Home } from './home';

@Component({
  selector: 'app-root',
  imports: [Home],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<app-home [content]="content" />',
})
export class App {
  private readonly location = inject(PlatformLocation);

  /** /en/ (com ou sem barra final) é inglês; o resto é português. */
  protected readonly content = {
    ...(/\/en\/?$/.test(this.location.pathname) ? EN : PT),
    base: this.location.getBaseHrefFromDOM() ?? '/',
  };
}
