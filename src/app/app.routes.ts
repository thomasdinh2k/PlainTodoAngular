import { Routes } from '@angular/router';
import { SignInComponent } from './pages/sign-in/sign-in.component';
import { SignInRf } from './pages/sign-in-rf/sign-in-rf';
import { DynamicFormPage } from './pages/dynamic-form/dynamic-form-page';

export const routes: Routes = [
  { path: 'sign-in', component: SignInComponent },
  { path: 'sign-in-rf', component: SignInRf },
  { path: 'dynamic-form', component: DynamicFormPage },
];
