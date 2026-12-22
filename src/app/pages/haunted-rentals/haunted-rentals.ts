import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

type HouseType = 'castle' | 'cottage' | 'apartment';
type TypeFilter = HouseType | 'all';
const SORT_KEYS = ['price', 'rating', 'ghosts'] as const;
type SortKey = (typeof SORT_KEYS)[number]; // 'price' | 'rating' | 'ghosts'

interface Rental {
  name: string;
  type: HouseType;
  price: number;
  rating: number;
  ghosts: number;
  note: string;
}

const PAGE_SIZE = 3;

const RENTALS: readonly Rental[] = [
  {
    name: 'Castle Dampstone',
    type: 'castle',
    price: 320,
    rating: 4.8,
    ghosts: 13,
    note: 'Moat included. So is the thing in the moat.',
  },
  {
    name: 'Whispering Cottage',
    type: 'cottage',
    price: 85,
    rating: 4.1,
    ghosts: 2,
    note: 'The whispers are mostly recipes.',
  },
  {
    name: 'Flat 13B',
    type: 'apartment',
    price: 60,
    rating: 3.2,
    ghosts: 1,
    note: 'The ghost pays half the rent. Late.',
  },
  {
    name: 'Fort Regret',
    type: 'castle',
    price: 210,
    rating: 3.9,
    ghosts: 7,
    note: 'Great views of your past mistakes.',
  },
  {
    name: 'Creaky Pines',
    type: 'cottage',
    price: 95,
    rating: 4.5,
    ghosts: 3,
    note: 'Every floorboard has an opinion.',
  },
  {
    name: 'The Cold Spot Studio',
    type: 'apartment',
    price: 72,
    rating: 4.0,
    ghosts: 2,
    note: 'Free air conditioning, all year, no off switch.',
  },
  {
    name: 'Count Bernard’s Keep',
    type: 'castle',
    price: 450,
    rating: 4.9,
    ghosts: 21,
    note: 'No mirrors. No garlic. Lovely breakfast.',
  },
  {
    name: 'Gran’s Old Place',
    type: 'cottage',
    price: 40,
    rating: 5,
    ghosts: 1,
    note: 'Gran is still here. You look thin.',
  },
  {
    name: 'Elevator to Floor -7',
    type: 'apartment',
    price: 55,
    rating: 2.4,
    ghosts: 9,
    note: 'The building only has four floors.',
  },
  {
    name: 'Mildew Manor',
    type: 'castle',
    price: 180,
    rating: 2.9,
    ghosts: 5,
    note: 'The ghosts asked for a dehumidifier.',
  },
  {
    name: 'Foggy Hollow Hut',
    type: 'cottage',
    price: 66,
    rating: 3.6,
    ghosts: 4,
    note: 'Cosy. You will not find the door again.',
  },
  {
    name: 'Poltergeist Penthouse',
    type: 'apartment',
    price: 275,
    rating: 4.4,
    ghosts: 6,
    note: 'Furniture rearranged daily at no extra cost.',
  },
];

/**
 * Rental listing with search, filter, sort and pagination.
 * This state lives only in signals, so a refresh or a shared link loses it.
 */
@Component({
  selector: 'app-haunted-rentals',
  templateUrl: './haunted-rentals.html',
  styleUrl: './haunted-rentals.css',
})
export class HauntedRentals {
  protected readonly types: readonly { key: TypeFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'castle', label: '🏰 Castles' },
    { key: 'cottage', label: '🛖 Cottages' },
    { key: 'apartment', label: '🏢 Apartments' },
  ];
  protected readonly typeIcons: Record<HouseType, string> = {
    castle: '🏰',
    cottage: '🛖',
    apartment: '🏢',
  };

  protected readonly search = signal('');
  protected readonly type = signal<TypeFilter>('all');
  protected readonly sort = signal<SortKey>('price');
  protected readonly page = signal(1);

  private router = inject(Router);
  private activeRoute = inject(ActivatedRoute);

  protected readonly results = computed(() => {
    const term = this.search().trim().toLowerCase();
    const type = this.type();
    const sort = this.sort();

    return RENTALS.filter(
      (r) => (type === 'all' || r.type === type) && r.name.toLowerCase().includes(term),
    ).sort((a, b) => (sort === 'price' ? a.price - b.price : b[sort] - a[sort]));
  });

  protected readonly pageCount = computed(() =>
    Math.max(1, Math.ceil(this.results().length / PAGE_SIZE)),
  );

  protected readonly visible = computed(() => {
    const start = (this.page() - 1) * PAGE_SIZE;
    return this.results().slice(start, start + PAGE_SIZE);
  });

  constructor() {
    this.activeRoute.queryParams.subscribe((params: Record<string, string | undefined>) => {
      const isTypeFilter = (value: string | undefined): value is TypeFilter => {
        return this.types.some((t) => t.key === value);
      };

      const isSortKey = (value: string | undefined): value is SortKey => {
        if (!value) return false;
        return SORT_KEYS.some((k) => k === value);
      };

      // type SortKey = 'price' | 'rating' | 'ghosts';

      const { search, type, sort } = params;
      this.search.set(search ?? '');
      this.type.set(isTypeFilter(type) ? type : 'all');
      this.sort.set(isSortKey(sort) ? sort : 'price');

      let page = isNaN(Number(params['page'])) ? 1 : Number(params['page']);

      // console.log(page);

      if (page < 0) page = 1;
      if (page > this.pageCount()) page = this.pageCount();

      this.page.set(page);
    });
  }

  // A new search, filter or sort gives a new list, so go back to page 1.
  protected setSearch(value: string): void {
    // this.router.navigate([], {
    //   queryParams: { sort },
    //   queryParamsHandling: 'merge', // Preserve other query parameters
    // });

    this.router.navigate([], {
      queryParams: {
        search: value,
        page: 1,
      },
      queryParamsHandling: 'merge',
    });

    // this.search.set(value);
    // this.page.set(1);
  }

  protected setType(value: TypeFilter): void {
    this.router.navigate([], {
      queryParams: {
        type: value,
        page: 1,
      },
      queryParamsHandling: 'merge',
    });

    // this.type.set(value);
    // this.page.set(1);
  }

  protected setSort(value: string): void {
    this.router.navigate([], {
      queryParams: {
        sort: value,
        page: 1,
      },
      queryParamsHandling: 'merge',
    });
    // this.sort.set(value as SortKey);
    // this.page.set(1);
  }

  protected setPage(page: number): void {
    // this.page.set(page);
    this.router.navigate([], {
      queryParams: {
        page,
      },
      queryParamsHandling: 'merge',
    });
  }

  protected reset(): void {
    // this.search.set('');
    // this.type.set('all');
    // this.sort.set('price');
    // this.page.set(1);

    this.router.navigate([]);
  }
}
