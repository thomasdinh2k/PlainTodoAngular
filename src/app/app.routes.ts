import { Routes } from '@angular/router';
import { CloudRegistry } from './pages/cloud-registry/cloud-registry';
import { HauntedRentals } from './pages/haunted-rentals/haunted-rentals';
import { NorthPole } from './pages/north-pole/north-pole';
import { FormTasks } from './pages/north-pole/rooms/form-tasks';
import { OpenGift, WrappedGift } from './pages/north-pole/rooms/gifts';
import { GuardTasks } from './pages/north-pole/rooms/guard-tasks';
import { SantaOffice } from './pages/north-pole/rooms/santa-office';
import { CookieBudget, NaughtyList } from './pages/north-pole/rooms/secret-files';
import { ToyOrder } from './pages/north-pole/rooms/toy-order';
import { Workshop } from './pages/north-pole/rooms/workshop';
import { WriteLetter } from './pages/north-pole/rooms/write-letter';
import { SockExchange } from './pages/sock-exchange/sock-exchange';
import {
  giftGuard,
  northPoleGuardFactoryFn,
  unsavedChangesGuard,
} from './guards/north-pole-guards';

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
      {
        path: 'workshop',
        component: Workshop,
        canActivate: [northPoleGuardFactoryFn(['santa', 'elf'])],
      },
      {
        path: 'letter',
        component: WriteLetter,
        canActivate: [northPoleGuardFactoryFn(['visitor'])],
        canDeactivate: [unsavedChangesGuard],
      },
      {
        path: 'office',
        component: SantaOffice,
        canActivateChild: [northPoleGuardFactoryFn(['santa'], ['/north-pole/office'])],
        children: [
          { path: 'naughty-list', component: NaughtyList },
          { path: 'cookie-budget', component: CookieBudget },
        ],
      },
      { path: 'gift', component: OpenGift, canMatch: [giftGuard] },
      { path: 'gift', component: WrappedGift },
      { path: 'form-tasks', component: FormTasks },
      { path: 'toy-order', component: ToyOrder },
    ],
  },
];
