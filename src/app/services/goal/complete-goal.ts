import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {CompleteGoalRequest} from './Goal';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';
import {catchError, of, tap} from 'rxjs';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CompleteGoal {
  private http = inject(HttpClient);
  private notification = inject(SuccessMessageNotification);
  private errorNotification = inject(ErrorMessageNotification);
  execute(request: CompleteGoalRequest){
    return this.http.put(`${environment.apiUrl}/goal/complete`, request).pipe(
      tap(()=>{
        this.notification.show('Goal completed successfully');
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorNotification.show(error)
        return of();
      })
    );
  }
}
