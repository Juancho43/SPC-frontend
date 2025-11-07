import {inject, Injectable} from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SuccessMessageNotification {
  private snackbar = inject(MatSnackBar);
  show(message: string = 'Successful request'): void {
    this.snackbar.open(message, 'Close', {duration: 3000, verticalPosition: 'top',horizontalPosition:'end', panelClass: 'snackbar-success' });
  }
}
