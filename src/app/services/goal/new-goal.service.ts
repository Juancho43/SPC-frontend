import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {CreateGoalRequest, Goal} from './Goal';
import {environment} from '../../../environments/environment';
import {catchError, of, tap} from 'rxjs';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';

@Injectable({
  providedIn: 'root'
})
export class NewGoalRequest {
  private http = inject(HttpClient);

  private notification = inject(SuccessMessageNotification);
  private errorNotification = inject(ErrorMessageNotification);
  create(request: CreateGoalRequest) {
    console.log(request);
    return this.http.post<Goal>(`${environment.apiUrl}/goal/create`, request).pipe(
      tap(()=>{
        this.notification.show('Goal created successfully');
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorNotification.show(error)
        return of();
      })
    );
  }
}
