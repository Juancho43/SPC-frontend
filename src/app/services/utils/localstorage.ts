import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class Localstorage {
  private http = inject(HttpClient);
  url = 'http://localhost:3004';
  set(key: string, value: string) {
    return this.http.post(`${this.url}/save`, {data: value});
  }
  get (key: string) {
    return this.http.get<{data: string}>(`${this.url}/read`);
  }
}
