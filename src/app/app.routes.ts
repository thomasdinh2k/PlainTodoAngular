import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot, Routes } from '@angular/router';
import { CloudRegistry } from './pages/cloud-registry/cloud-registry';
import { HauntedRentals } from './pages/haunted-rentals/haunted-rentals';
import { NorthPole } from './pages/north-pole/north-pole';
import { OpenGift, WrappedGift } from './pages/north-pole/rooms/gifts';
import { GuardTasks } from './pages/north-pole/rooms/guard-tasks';
import { SantaOffice } from './pages/north-pole/rooms/santa-office';
import { CookieBudget, NaughtyList } from './pages/north-pole/rooms/secret-files';
import { Workshop } from './pages/north-pole/rooms/workshop';
import { WriteLetter } from './pages/north-pole/rooms/write-letter';
import { SockExchange } from './pages/sock-exchange/sock-exchange';

// const titleResolver: ResolveFn<string> = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
//
//   console.log(route, state);
//
//   return 'abcd';
// }

export const routes: Routes = [
  { path: 'clouds/:name', component: CloudRegistry },
  { path: 'clouds', component: CloudRegistry, title: 'Department of Cloud Ownership' },
  { path: 'socks', component: SockExchange, title: 'Socks' },
  { path: 'haunts', component: HauntedRentals, title: 'Haunted House Rentals' },
  {
    path: 'north-pole',
    component: NorthPole,
    title: 'North Pole',
    children: [
      { path: '', component: GuardTasks },
      { path: 'workshop', component: Workshop },
      { path: 'letter', component: WriteLetter },
      {
        path: 'office',
        component: SantaOffice,
        children: [
          { path: 'naughty-list', component: NaughtyList },
          { path: 'cookie-budget', component: CookieBudget },
        ],
      },
      // Same path twice: without a guard, the first one always wins.
      { path: 'gift', component: OpenGift },
      { path: 'gift', component: WrappedGift },
    ],
  },
];
