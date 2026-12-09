
import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { AllTasks } from './pages/all-tasks/all-tasks';
import { CreateTask } from './pages/create-task/create-task';
import { Calendar } from './pages/calendar/calendar';
import { authGuard } from './guards/auth-guards.ts/auth-guards.ts';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'sign-in',
    pathMatch: 'full'
  },

  // Public authentication pages
  {
    path: 'sign-in',
    loadComponent: () =>
      import('./pages/auth/sign-in/sign-in')
        .then(m => m.SignIn)
  },
  {
    path: 'sign-up',
    loadComponent: () =>
      import('./pages/auth/signup/signup')
        .then(m => m.Signup)
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./pages/auth/forgot-password/forgot-password')
        .then(m => m.ForgotPassword)
  },

  // Protected application pages
  {
    path: '',
    component: MainLayout,
    canActivateChild: [authGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'all-tasks', component: AllTasks },
      { path: 'create-task', component: CreateTask },
      { path: 'calendar', component: Calendar }
    ]
  },

  // Unknown routes
  {
    path: '**',
    redirectTo: 'sign-in'
  }
];
