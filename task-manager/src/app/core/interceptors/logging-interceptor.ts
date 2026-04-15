import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Request started:', req.url);

  const startTime = Date.now();

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        const duration = Date.now() - startTime;
        console.log('Response received:', {
          url: req.url,
          status: event.status,
          time: duration + 'ms',
        });
      }
    }),
  );
};
