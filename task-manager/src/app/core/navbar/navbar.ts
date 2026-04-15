import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/services/auth';
import { Subject, takeUntil } from 'rxjs';
import { NotificationService } from '../../core/services/notification';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private router = inject(Router);
  private notificationService = inject(NotificationService);

  message: string | null = null;

  isAuthenticated = false;

  // 🔥 cleanup subject (important for later)
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    // ✅ Subscribe to auth state
    this.authService
      .getAuthState$()
      .pipe(takeUntil(this.destroy$))
      .subscribe((state) => {
        this.isAuthenticated = state.isAuthenticated;
      });

    this.notificationService.notification$.pipe(takeUntil(this.destroy$)).subscribe((msg) => {
      this.message = msg;
      setTimeout(() => (this.message = null), 2000); // auto clear after 2 sec
    });
  }

  onLogout(): void {
    this.authService.removeToken();
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    // ✅ cleanup subscription
    this.destroy$.next();
    this.destroy$.complete();
  }
}
