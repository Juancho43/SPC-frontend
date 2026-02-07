import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {CurrentFilter} from './current-filter';
import {environment} from '../../../environments/environment';
import {CurrentProfile} from '../profile/current-profile';
import {Goaleable} from './Goaleable';

@Injectable({
  providedIn: 'root',
})
export class GetGoalsByState {
  private http = inject(HttpClient);
  private currentFilter = inject(CurrentFilter);
  private currentProfile = inject(CurrentProfile);
  state = this.currentFilter.currentFilter();
  order = this.currentFilter.sortFilter();
  profile = this.currentProfile.getProfile();
  execute(state: string, order: string) {
    return this.http.get<Goaleable[]>(`${environment.apiUrl}/goal/get/by/state/${order}/${state}/${this.profile()?.id!}`, {})
  }
}
