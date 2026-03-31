import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-auth',
  imports: [],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth implements OnInit {
      ngOnInit(): void {
      console.log('Auth Component initialized');
    }
  }
