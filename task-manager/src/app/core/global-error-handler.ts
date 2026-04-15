import { ErrorHandler, inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private snackBar = inject(MatSnackBar);

  handleError(error: any): void {
    console.error('Global Error:', error);
    this.snackBar.open('Something went wrong. Please try again.', 'Close', { duration: 3000 });
  }
}
