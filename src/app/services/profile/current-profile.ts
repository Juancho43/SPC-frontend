import { inject, Injectable, linkedSignal, signal} from '@angular/core';
import {Profile} from './Profile';
import {GetProfile} from './get-profile';
import {rxResource} from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class CurrentProfile{
  private getProfileService = inject(GetProfile);
  private currentProfileId = signal<string>('-');

  private profileQuery=  rxResource({
    params: () => ({id:this.currentProfileId()}),
    stream :  ({params}) =>  this.getProfileService.getProfile(params.id),
  })
  private profile = linkedSignal<Profile | undefined>(() => {
    return (this.profileQuery.isLoading() && this.profileQuery.error() )? undefined : this.profileQuery.value();
  })
  reload(){
    this.profileQuery.reload();
  }
  getProfile() {
    return this.profile;
  }
  setProfile(id: string){
    this.currentProfileId.set(id);
  }

}
