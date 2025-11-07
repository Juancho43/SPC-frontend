import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {Goal} from './Goal';
import {catchError, of, tap} from 'rxjs';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';

@Injectable({
  providedIn: 'root'
})
export class GetGoal {
  private http = inject(HttpClient);
  private notification = inject(SuccessMessageNotification);
  private errorNotification = inject(ErrorMessageNotification);
  execute(goalId: string) {
    return this.http.get<Goal>(`${environment.apiUrl}/goal/get/id/${goalId}`).pipe(
      tap(()=>{
        this.notification.show('Goal loaded successfully');
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorNotification.show(error)
        return of();
      })
    );
  }
}
