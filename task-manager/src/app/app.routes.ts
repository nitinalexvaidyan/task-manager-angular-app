// import { Routes } from '@angular/router';
// import {Auth} from './auth/auth'
// import { TaskList } from './task/components/task-list/task-list';
// import { TaskItem } from './task/components/task-item/task-item';

// export const routes: Routes = [
//   {
//     path: 'tasklist',
//     component: TaskList
//   },
//     {
//     path: 'taskitem',
//     component: TaskItem
//   },
//       {
//     path: 'auth',
//     component: Auth
//   }
// ];

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tasklist',
    loadComponent: () =>
      import('./task/components/task-list/task-list')
        .then(m => m.TaskList)
  },
  {
    path: 'taskitem',
    loadComponent: () =>
      import('./task/components/task-item/task-item')
        .then(m => m.TaskItem)
  },
  {
    path: 'auth',
    loadComponent: () =>
      import('./auth/auth')
        .then(m => m.Auth)
  }
];