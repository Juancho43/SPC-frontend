import {computed, effect, inject, Injectable, NgZone, signal} from '@angular/core';
import {Profile} from './Profile';
import {GetProfile} from './get-profile';
import {rxResource} from '@angular/core/rxjs-interop';
import {Localstorage} from '../utils/localstorage';
import {BackendHealth} from '../utils/backend-health.service';

@Injectable({
  providedIn: 'root'
})
export class CurrentProfile{
  private health = inject(BackendHealth);
  private getProfileService = inject(GetProfile);
  private localstorage = inject(Localstorage);


  private userIdQuery =  rxResource({

    stream :  () =>  this.localstorage.get('userId'),
  })

  private profileQuery=  rxResource({
    params: () => ({id:this.userIdQuery.value()?.data!}),
    stream :  ({params}) =>  this.getProfileService.getProfile(params.id),
  })
  private profile = computed<Profile | undefined>(() => {
    return this.profileQuery.isLoading() ? undefined : this.profileQuery.value();
  })
  constructor() {
  }
  reload(){

    this.userIdQuery.reload();
  this.profileQuery.reload();
  }

  getProfile() {
    return this.profile;
  }
}
