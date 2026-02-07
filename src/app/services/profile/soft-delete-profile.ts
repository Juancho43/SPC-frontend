import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';
import {CreateProfileRequest, Profile} from './Profile';
import {environment} from '../../../environments/environment';
import {catchError, of, tap} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SoftDeleteProfile {

  private http = inject(HttpClient);
  private notification = inject(SuccessMessageNotification);
  private errorNotification = inject(ErrorMessageNotification);
  execute(id: string) {
    return this.http.delete<Profile>(`${environment.apiUrl}/profile/softDelete/${id}`).pipe(
      tap(()=>{
        this.notification.show('Profile softdeleted successfully');
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorNotification.show(error)
        return of();
      })
    )
  }
}
