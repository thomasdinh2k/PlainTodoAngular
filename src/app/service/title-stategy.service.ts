import { inject, Injectable } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Injectable()
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly defaultTitle = this.title.getTitle();
  override updateTitle(snapshot: RouterStateSnapshot) {
    const pageTitle = this.buildTitle(snapshot) || this.defaultTitle;

    this.title.setTitle(`⭐ - ${pageTitle}`);
  }

  public setTitle(name: string) {
    this.title.setTitle(`⭐ - ${name}`);
  }
}
