import { Routes } from '@angular/router';
import { SignInComponent } from './pages/sign-in/sign-in.component';
import { SignInRf } from './pages/sign-in-rf/sign-in-rf';
import { DynamicFormPage } from './pages/dynamic-form/dynamic-form-page';
import { TaskPage } from './pages/tasks/task-page/task-page';
import { TaskFormTemplateDriven } from './pages/forms-lab/task-form-template-driven/task-form-template-driven';
import { TaskFormReactive } from './pages/forms-lab/task-form-reactive/task-form-reactive';

export const routes: Routes = [
  { path: 'sign-in', component: SignInComponent },
  { path: 'sign-in-rf', component: SignInRf },
  { path: 'dynamic-form', component: DynamicFormPage },
  { path: 'tasks', component: TaskPage },
  { path: 'forms-td', component: TaskFormTemplateDriven },
  { path: 'forms-rf', component: TaskFormReactive },
];
