import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';
import {CreateProfileRequest, Profile} from './Profile';
import {environment} from '../../../environments/environment';
import {catchError, of, tap} from 'rxjs';
import {Localstorage} from '../utils/localstorage';

@Injectable({
  providedIn: 'root'
})
export class NewProfile {
  private http = inject(HttpClient);
  private notification = inject(SuccessMessageNotification);
  private errorNotification = inject(ErrorMessageNotification);
   execute(request: CreateProfileRequest) {
    return this.http.post<Profile>(`${environment.apiUrl}/profile/create`, request).pipe(
      tap(()=>{
        this.notification.show('Profile created successfully');
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorNotification.show(error)
        return of();
      })
    )
  }
}
