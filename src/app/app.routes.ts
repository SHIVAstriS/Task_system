import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { AllTasks } from './pages/all-tasks/all-tasks';
import { CreateTask } from './pages/create-task/create-task';
import { Calendar } from './pages/calendar/calendar';

export const routes: Routes = [

 
  {
    path: '',
    redirectTo: 'sign-in',
    pathMatch: 'full'
  },


  {
    path: 'sign-in',
    loadComponent: () =>
      import('./pages/auth/sign-in/sign-in')
        .then(m => m.SignIn)
  },

  // Main application layout
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'all-tasks', component: AllTasks },
      { path: 'create-task', component: CreateTask },
      { path: 'calendar', component: Calendar }
    ]
  },

  // Unknown pages
 
];