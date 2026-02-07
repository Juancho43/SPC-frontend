import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GetGoalStates {
  private http = inject(HttpClient);

  execute() {
    return this.http.get<string[]>(`${environment.apiUrl}/goal/get/states`);
  }
}
