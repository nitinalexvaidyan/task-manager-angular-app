import { Routes } from '@angular/router';
import { authGuard } from '../app/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'tasks',
    loadComponent: () => import('./task/components/task-list/task-list').then((m) => m.TaskList),
    canActivate: [authGuard],
  },
  {
    path: 'create-task',
    loadComponent: () =>
      import('./task/components/task-form/task-form').then((m) => m.TaskFormComponent),
  },
  {
    path: 'search',
    loadComponent: () => import('./task/components/search/search').then((m) => m.SearchComponent),
  },
  // {
  //   path: 'tasks/:id',
  //   loadComponent: () =>
  //     import('./task/task-detail/task-detail.component').then((m) => m.TaskDetailComponent),
  //   canActivate: [authGuard],
  // },
  {
    path: 'tasklist',
    loadComponent: () => import('./task/components/task-list/task-list').then((m) => m.TaskList),
  },
  {
    path: 'taskitem',
    loadComponent: () => import('./task/components/task-item/task-item').then((m) => m.TaskItem),
  },
  {
    path: 'auth',
    loadComponent: () => import('./auth/auth').then((m) => m.Auth),
  },
  {
    path: 'not-found',
    loadComponent: () => import('./core/not-found/not-found').then((m) => m.NotFound),
  },
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  { path: '**', redirectTo: '/not-found' },
];
