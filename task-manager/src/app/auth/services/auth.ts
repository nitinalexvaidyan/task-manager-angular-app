import { HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, delay } from 'rxjs';
import { Observable, of } from 'rxjs';

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = 'auth_token';

  // 🔥 NEW: BehaviorSubject
  private authState = new BehaviorSubject<AuthState>({
    isAuthenticated: false,
    token: null,
  });

  constructor() {
    this.loadFromStorage(); // load on app start
  }

  getAuthState$() {
    return this.authState.asObservable();
  }

  private setAuthState(state: Partial<AuthState>) {
    const current = this.authState.getValue();
    this.authState.next({ ...current, ...state });
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
    this.setAuthState({
      isAuthenticated: true,
      token: token,
    });
  }

  removeToken(): void {
    localStorage.removeItem(this.tokenKey);
    this.setAuthState({
      isAuthenticated: false,
      token: null,
    });
  }

  private loadFromStorage(): void {
    const token = localStorage.getItem(this.tokenKey);
    if (token) {
      this.setAuthState({
        isAuthenticated: true,
        token: token,
      });
    }
  }

  isAuthenticated(): boolean {
    return this.authState.getValue().isAuthenticated;
  }

  login(email: string, password: string): Observable<string> {
    console.log(`AUTH CHECK: Calling login API for email: ${email} ...`);
    const payload = {
      user: email,
      exp: Math.floor(Date.now() / 1000) + 10, // expires in 30 sec
    };

    const fakeToken = btoa(JSON.stringify(payload)); // encode
    return of(fakeToken);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  decodeToken(token: string): any {
    try {
      return JSON.parse(atob(token));
    } catch {
      return null;
    }
  }

  isTokenExpired(token: string): boolean {
    const decoded = this.decodeToken(token);
    if (!decoded?.exp) return true;
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp < currentTime;
  }

  refreshToken(): Observable<string> {
    console.log('Refreshing token...');
    const payload = {
      user: 'refreshed-user',
      exp: Math.floor(Date.now() / 1000) + 10,
    };
    const newToken = btoa(JSON.stringify(payload));
    return of(newToken).pipe(delay(1000)); // simulate API delay
  }
}
