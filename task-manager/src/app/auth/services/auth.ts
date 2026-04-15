import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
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
    // 🔥 Fake API (since no backend yet)

    console.log(`Calling login API with creds ...${email} - ${password}`);
    const tokenDummy = 'dummy-token';
    // simulate API response (token)
    return of(tokenDummy);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}
