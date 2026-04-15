import { Component, signal } from '@angular/core';
import { Navbar } from './core/navbar/navbar';
import { RouterOutlet, RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoadingService } from '../app/core/services/loading';
import { NetworkService } from '../app/core/services/network';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Navbar,
    RouterModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    AsyncPipe,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('task-manager');
  constructor(
    public loadingService: LoadingService,
    public networkService: NetworkService,
  ) {}
}
