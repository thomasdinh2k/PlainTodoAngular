import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Badge, NorthPoleService } from '../../service/north-pole.service';

/** Layout for every North Pole room: badge picker, room links, and the current room. */
@Component({
  selector: 'app-north-pole',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './north-pole.html',
  styleUrl: './north-pole.css',
})
export class NorthPole {
  protected readonly northPole = inject(NorthPoleService);

  protected readonly badges: readonly { key: Badge; label: string }[] = [
    { key: 'visitor', label: '🧍 Visitor' },
    { key: 'elf', label: '🧝 Elf' },
    { key: 'santa', label: '🎅 Santa' },
  ];

  protected readonly rooms = [
    { path: '/north-pole', label: '📋 Tasks', exact: true },
    { path: '/north-pole/workshop', label: '🔨 Workshop', exact: false },
    { path: '/north-pole/letter', label: '✉️ Letter', exact: false },
    { path: '/north-pole/office', label: '🗄️ Santa’s office', exact: false },
    { path: '/north-pole/gift', label: '🎁 Gift', exact: false },
  ];
}
