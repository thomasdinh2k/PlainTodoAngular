import { Routes } from '@angular/router';
import { SignInComponent } from './pages/sign-in/sign-in.component';
import { SignInRf } from './pages/sign-in-rf/sign-in-rf';
import { DynamicFormPage } from './pages/dynamic-form/dynamic-form-page';
import { TaskPage } from './pages/tasks/task-page/task-page';

export const routes: Routes = [
  { path: 'sign-in', component: SignInComponent },
  { path: 'sign-in-rf', component: SignInRf },
  { path: 'dynamic-form', component: DynamicFormPage },
  { path: 'tasks', component: TaskPage }
];
