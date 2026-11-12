import { Component, input } from '@angular/core';
import { TaskStat } from '../../tasks/task.model';

const TILES: readonly { key: keyof TaskStat; label: string }[] = [
  { key: 'total', label: 'Total' },
  { key: 'active', label: 'Active' },
  { key: 'done', label: 'Done' },
  { key: 'high', label: 'High' },
];

/** The four summary tiles. */
@Component({
  selector: 'app-task-stats',
  templateUrl: './task-stats.html',
  styleUrl: './task-stats.css',
})
export class TaskStats {
  readonly stat = input.required<TaskStat>();

  protected readonly tiles = TILES;
}
