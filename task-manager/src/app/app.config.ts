import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';

// 🔥 NgRx imports
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { taskReducer } from './store/tasks/task.reducer';
import { TASK_FEATURE_KEY } from './store/tasks/task.state';
import { TaskEffects } from './store/tasks/task.effects';
import { loggingInterceptor } from '../app/core/interceptors/logging-interceptor';
import { loadingInterceptor } from '../app/core/interceptors/loading-interceptor';
import { errorInterceptor } from '../app/core/interceptors/error-interceptor';
import { retryInterceptor } from '../app/core/interceptors/retry-interceptor';
import { authInterceptor } from '../app/core/interceptors/auth-interceptor';
import { offlineInterceptor } from '../app/core/interceptors/offline-interceptor';

import { ErrorHandler } from '@angular/core';
import { GlobalErrorHandler } from '../app/core/global-error-handler';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: ErrorHandler,
      useClass: GlobalErrorHandler,
    },
    // provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([
        loggingInterceptor,
        offlineInterceptor,
        authInterceptor,
        loadingInterceptor,
        retryInterceptor,
        errorInterceptor,
      ]),
    ),
    provideStore({ [TASK_FEATURE_KEY]: taskReducer }), // empty for now
    provideEffects([TaskEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: false }), // set true in prod
  ],
};
