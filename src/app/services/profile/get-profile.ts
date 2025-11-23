import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Localstorage} from '../utils/localstorage';
import {environment} from '../../../environments/environment';
import {Profile} from './Profile';
import {catchError, of, tap} from 'rxjs';
import {SuccessMessageNotification} from '../utils/success-message-notification';
import {ErrorMessageNotification} from '../utils/error-message-notification';

@Injectable({
  providedIn: 'root'
})
export class GetProfile {
  private http = inject(HttpClient);
  private errorNotification = inject(ErrorMessageNotification);
  getProfile(id: string) {
    return this.http.get<Profile>(`${environment.apiUrl}/profile/get/id/${id}`).pipe();
  }

}
