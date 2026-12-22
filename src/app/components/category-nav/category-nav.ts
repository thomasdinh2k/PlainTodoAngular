import { Component, inject, input } from '@angular/core';
import { CategoryCounts, CategoryFilter } from '../../tasks/task.model';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

interface CategoryNavItem {
  key: CategoryFilter;
  label: string;
}

/** Sidebar list of categories with their task counts. */
@Component({
  selector: 'app-category-nav',
  templateUrl: './category-nav.html',
  styleUrl: './category-nav.css',
  imports: [RouterLink, RouterLinkActive],
})
export class CategoryNav {
  /** Category marked as current. Filtering is not implemented yet, so it stays on "all". */
  readonly current = input<CategoryFilter>('all');

  private router = inject(Router);

  navigate(where: 'cloud' | 'sock'): void {
    if (where === 'cloud') {
      this.router.navigate(['/clouds'])
    } else {
      this.router.navigate(['/socks']);
    }
  }

}
