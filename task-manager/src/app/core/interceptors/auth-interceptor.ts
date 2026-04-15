import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../auth/services/auth';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';

let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const addToken = (req: HttpRequest<any>, token: string | null) => {
    if (!token) return req;
    return req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  };

  const handleTokenRefresh = (req: HttpRequest<any>, next: HttpHandlerFn) => {
    if (!isRefreshing) {
      isRefreshing = true;
      refreshTokenSubject.next(null);

      return authService.refreshToken().pipe(
        switchMap((newToken) => {
          isRefreshing = false;
          authService.setToken(newToken);
          refreshTokenSubject.next(newToken);
          return next(addToken(req, newToken));
        }),
        catchError((err) => {
          isRefreshing = false;
          authService.removeToken();
          router.navigate(['/login']);
          return throwError(() => err);
        }),
      );
    } else {
      // 🔥 WAIT for token
      return refreshTokenSubject.pipe(
        filter((token) => token != null),
        take(1),
        switchMap((token) => {
          return next(addToken(req, token));
        }),
      );
    }
  };

  const token = authService.getToken();
  if (!token) {
    return next(req);
  }

  if (token && authService.isTokenExpired(token)) {
    return handleTokenRefresh(req, next);
  }

  // 🔥 NEW: expiry check
  if (authService.isTokenExpired(token)) {
    console.log('Token expired !!!');
    authService.removeToken();
    router.navigate(['/login']);
    return next(req); // or block (we'll refine later)
  }

  // skipping token add for login endpoint
  const isAuthApi = req.url.includes('/login');
  if (isAuthApi) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(authReq);
};
