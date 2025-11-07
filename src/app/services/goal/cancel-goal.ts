import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';
import {CancelGoalRequest, CompleteGoalRequest} from './Goal';
import {environment} from '../../../environments/environment';
import {catchError, of, tap} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CancelGoal {
  private http = inject(HttpClient);
  private notification = inject(SuccessMessageNotification);
  private errorNotification = inject(ErrorMessageNotification);
  execute(request: CancelGoalRequest) {
    return this.http.put(`${environment.apiUrl}/goal/cancel`, request).pipe(
      tap(()=>{
        this.notification.show('Goal canceled successfully');
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorNotification.show(error)
        return of();
      })
    );
  }
}
