import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, TitleStrategy } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { AppTitleStrategy } from '../../service/title-stategy.service';

interface Certificate {
  id: number;
  name: string;
  shape: string;
  altitude: number;
}
export interface Featured {
  name: string;
  owner: string;
  note: string;
}

// interface Featured
@Component({
  selector: 'app-cloud-registry',
  templateUrl: './cloud-registry.html',
  styleUrl: './cloud-registry.css',
  providers: [{ provide: Title, useExisting: TitleStrategy }]
})
export class CloudRegistry {
  private route = inject(ActivatedRoute);
  private title = inject(Title);

  private readonly shapes = [
    'duck',
    'disappointed uncle',
    'slightly larger cloud',
    'tax return',
    'sleeping walrus',
    'Tuesday',
  ];

  readonly featured: Featured[] = [
    { name: 'Kevin', owner: 'Margaret, 84', note: 'Cumulus. Very fluffy. Bites.' },
    { name: 'Big Gray Larry', owner: 'Unclaimed', note: 'Nimbostratus. Cries often.' },
    { name: 'Wisp', owner: 'A goose', note: 'Cirrus. Barely there, like my motivation.' },
  ];

  protected readonly certificate = signal<Certificate | null>(null);

  constructor() {
    this.route.params.subscribe((params) => {
      if (params['name']) {
        this.register(params['name']);
      }
    })

    effect(() => {
      const name = this.certificate()?.name;
      if (name) {
        this.title.setTitle(`☁️: registered cloud ${name}`);
      }
    });
  }

  protected register(name: string): void {
    const newCloud = {
      id: Math.floor(Math.random() * 1e6),
      name: name.trim() || 'Unnamed Fluff',
      shape: this.shapes[Math.floor(Math.random() * this.shapes.length)],
      altitude: Math.floor(1000 + Math.random() * 9000),
    };
    this.certificate.set(newCloud);

    this.featured.unshift({
      name: newCloud.name,
      note: `${newCloud.shape}-shaped cloud at roughly ${newCloud.altitude} m`,
      owner: `User`,
    });
  }
}
