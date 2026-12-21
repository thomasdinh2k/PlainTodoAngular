import { Component, input } from '@angular/core';
import { CategoryCounts, CategoryFilter } from '../../tasks/task.model';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface CategoryNavItem {
  key: CategoryFilter;
  label: string;
}

const NAV_ITEMS: readonly CategoryNavItem[] = [
  { key: 'all', label: 'All tasks' },
  { key: 'work', label: 'Work' },
  { key: 'personal', label: 'Personal' },
  { key: 'study', label: 'Study' },
];

/** Sidebar list of categories with their task counts. */
@Component({
  selector: 'app-category-nav',
  templateUrl: './category-nav.html',
  styleUrl: './category-nav.css',
  imports: [RouterLink, RouterLinkActive],
})
export class CategoryNav {
  readonly counts = input.required<CategoryCounts>();
  /** Category marked as current. Filtering is not implemented yet, so it stays on "all". */
  readonly current = input<CategoryFilter>('all');

  protected readonly items = NAV_ITEMS;
}
