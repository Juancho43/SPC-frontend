import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {Profile} from './Profile';
import {ErrorMessageNotification} from '../utils/error-message-notification';

@Injectable({
  providedIn: 'root'
})
export class GetProfile {
  private http = inject(HttpClient);
  getProfile(id: string) {
    return this.http.get<Profile>(`${environment.apiUrl}/profile/get/id/${id}`).pipe();
  }

}
