import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  submitted = false;
  loading = false;

  loginForm = this.fb.group({
    email: ['nitin.vaidyan@ust.com', [Validators.required, Validators.email]],
    password: ['123abc', [Validators.required, Validators.minLength(6)]],
  });

  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    if (this.loginForm.invalid) return;
    this.loading = true;

    const email = this.f['email'].value!;
    const password = this.f['password'].value!;

    this.authService.login(email, password).subscribe({
      next: (token) => {
        // 🔥 update global state
        this.authService.setToken(token);
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        console.error('Login failed', err);
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      },
    });
  }
}
