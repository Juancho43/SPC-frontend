import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {EditProfileRequest} from './Profile';
import {environment} from '../../../environments/environment';
import {catchError, of, tap} from 'rxjs';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';

@Injectable({
  providedIn: 'root'
})
export class EditProfile {
  private http = inject(HttpClient);
  private notification = inject(SuccessMessageNotification);
  private errorNotification = inject(ErrorMessageNotification);
  execute(request: EditProfileRequest) {
    return this.http.put(`${environment.apiUrl}/profile/update`, request).pipe(
      tap(()=>{
        this.notification.show('Profile updated successfully');
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorNotification.show(error)
        return of();
      })
    )
  }
}
