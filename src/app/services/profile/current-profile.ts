import {computed, inject, Injectable} from '@angular/core';
import {Profile} from './Profile';
import {GetProfile} from './get-profile';
import {rxResource} from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class CurrentProfile{
  private getProfileService = inject(GetProfile);
  private profileQuery=  rxResource({
    stream : () => this.getProfileService.getProfile()
  })
  private profile = computed<Profile | undefined>(() => {
    return this.profileQuery.isLoading() ? undefined : this.profileQuery.value();
  })


  reload(){
    this.profileQuery.reload();
  }
  getProfile() {
    return this.profile;
  }
}
