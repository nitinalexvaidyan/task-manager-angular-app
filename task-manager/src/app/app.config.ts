import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

// 🔥 NgRx imports
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { taskReducer } from './store/tasks/task.reducer';
import { TASK_FEATURE_KEY } from './store/tasks/task.state';
import { TaskEffects } from './store/tasks/task.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    // provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    // 🧠 NgRx Setup
    provideStore({ [TASK_FEATURE_KEY]: taskReducer }), // empty for now
    provideEffects([TaskEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: false }), // set true in prod
  ],
};
