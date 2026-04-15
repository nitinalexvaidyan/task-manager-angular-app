import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log('Error caught :->', error);
      if (error.status === 401) {
        snackBar.open('Session expired. Please login again.', 'Close', { duration: 3000 });
        router.navigate(['/login']);
      } else if (error.status === 404) {
        snackBar.open('Resource not found', 'Close', { duration: 3000 });
      } else if (error.status >= 500) {
        snackBar.open('Server error. Try again later.', 'Close', { duration: 3000 });
      } else {
        snackBar.open('Something went wrong', 'Close', { duration: 3000 });
      }
      return throwError(() => error);
    }),
  );
};
