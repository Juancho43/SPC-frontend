import {Component, inject} from '@angular/core';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {CurrentProfile} from '../../../services/profile/current-profile';

@Component({
  selector: 'app-profile-component',
  imports: [
    MatProgressSpinner
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  private currentProfile = inject(CurrentProfile);
  profile = this.currentProfile.getProfile();

}
