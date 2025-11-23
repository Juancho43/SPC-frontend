import {inject, Injectable} from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BackendHealth {
 private http = inject(HttpClient);
  checkHealth() {
    return this.http.get<{status: string}>(`${environment.apiUrl}/health`);
  }
}
