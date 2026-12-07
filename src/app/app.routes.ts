import { Routes } from '@angular/router';
import { SignInComponent } from './pages/sign-in/sign-in.component';
import { SignInRf } from './pages/sign-in-rf/sign-in-rf';

export const routes: Routes = [
  { path: 'sign-in', component: SignInComponent },
  { path: 'sign-in-rf', component: SignInRf }
]
