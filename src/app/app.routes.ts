import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import {AllTasks} from './pages/all-tasks/all-tasks';
import { CreateTask} from './pages/create-task/create-task';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: 'dashboard',
                component: Dashboard
            },
            {
                path: 'all-tasks',
                component: AllTasks


            },

            {
               path: 'create-task',
               component: CreateTask
            }

        ]
 

    }

];
