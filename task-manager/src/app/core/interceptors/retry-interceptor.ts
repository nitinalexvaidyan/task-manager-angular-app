import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { retryWhen, scan, delayWhen } from 'rxjs/operators';
import { timer } from 'rxjs';

export const retryInterceptor: HttpInterceptorFn = (req, next) => {
  const maxRetries = 3;
  const initialDelay = 1000;

  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
    return next(req);
  }

  return next(req).pipe(
    retryWhen((errors) =>
      errors.pipe(
        scan((retryCount, error: HttpErrorResponse) => {
          // ❌ Do not retry client errors
          if (error.status >= 400 && error.status < 500) {
            throw error;
          }

          // ❌ Stop after max retries
          if (retryCount >= maxRetries) {
            throw error;
          }

          return retryCount + 1;
        }, 0),

        delayWhen((retryCount) => {
          const delay = initialDelay * Math.pow(2, retryCount - 1);
          console.log(`Retry ${retryCount} after ${delay}ms`);
          return timer(delay);
        }),
      ),
    ),
  );
};
