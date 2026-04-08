import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = 'auth_token';

  constructor() {}

  // ✅ Check if user is authenticated
  isAuthenticated(): boolean {
    const token = localStorage.getItem(this.tokenKey);
    return !!token && token.length > 0;
  }

  // ✅ Get token
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // ✅ Save token
  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  // ✅ Logout
  removeToken(): void {
    localStorage.removeItem(this.tokenKey);
  }
}
