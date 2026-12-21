import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot, Routes } from '@angular/router';
import { CloudRegistry } from './pages/cloud-registry/cloud-registry';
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
];
