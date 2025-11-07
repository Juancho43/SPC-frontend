import {inject, Injectable} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {ErrorMessage} from '../../components/shared/error-message/error-message.component';
import {HttpErrorResponse} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ErrorMessageNotification {
  private dialog = inject(MatDialog);
  show(message:HttpErrorResponse): void {
    this.dialog.open(ErrorMessage, {
      data: { message },
    });
  }
}
