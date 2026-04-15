import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NetworkService } from '../../core/services/network';
import { throwError } from 'rxjs';

export const offlineInterceptor: HttpInterceptorFn = (req, next) => {
  const networkService = inject(NetworkService);

  if (!networkService.isOnline) {
    console.log('Offline: blocking request');

    return throwError(
      () =>
        new HttpErrorResponse({
          status: 0,
          statusText: 'Offline',
          error: { message: 'No internet connection' },
        }),
    );
  }

  return next(req);
};
