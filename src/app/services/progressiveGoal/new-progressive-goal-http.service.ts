import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';
import {CreateGoalRequest, Goal, ProgressiveGoalRequest, ProgressiveGoalResponse} from '../goal/Goal';
import {environment} from '../../../environments/environment';
import {catchError, of, tap} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NewProgressiveGoalHttp {
  private http = inject(HttpClient);

  private notification = inject(SuccessMessageNotification);
  private errorNotification = inject(ErrorMessageNotification);
  create(request: ProgressiveGoalRequest) {
    console.log(request);
    return this.http.post<ProgressiveGoalResponse>(`${environment.apiUrl}/goal/create/progressive`, request).pipe(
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
