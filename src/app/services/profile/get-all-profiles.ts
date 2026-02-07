import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Profile} from './Profile';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GetAllProfiles {
  private http = inject(HttpClient);
  getProfiles() {
    return this.http.get<Profile[]>(`${environment.apiUrl}/profile/get/all`);
  }
}
