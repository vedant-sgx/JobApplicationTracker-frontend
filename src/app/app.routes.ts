import { Routes } from '@angular/router';
import { provideRouter } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard';
import { ApplicationList } from './features/applications/application-list/application-list';
import { ApplicationDetail } from './features/applications/application-detail/application-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
  { path: 'applications', component: ApplicationList },
  { path: 'applications/:id', component: ApplicationDetail },
];