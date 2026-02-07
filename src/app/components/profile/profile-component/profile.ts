import {Component, inject} from '@angular/core';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {ProfileSwitcher} from '../profile-switcher/profile-switcher';

@Component({
  selector: 'app-profile-component',
  imports: [
    ProfileSwitcher
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  private currentProfile = inject(CurrentProfile);
  profile = this.currentProfile.getProfile();

}
