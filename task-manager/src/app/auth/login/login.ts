import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  authService = inject(AuthService);

  constructor(private router: Router) {}

  onLoginSuccess(): void {
    // Navigate after successful login
    this.authService.setToken('dummy-token');
    this.router.navigate(['/tasks']);
  }

  onLogout(): void {
    // Clear auth and redirect
    this.authService.removeToken();
    this.router.navigate(['/login']);
  }
}
