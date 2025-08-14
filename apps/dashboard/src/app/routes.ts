import { Routes } from '@angular/router';
import { LoginComponent } from './screens/login.component';
import { TasksComponent } from './screens/tasks.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: 'login', component: LoginComponent },
  { path: 'tasks', component: TasksComponent }
];
