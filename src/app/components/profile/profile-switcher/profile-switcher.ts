import {Component, inject} from '@angular/core';
import {Menu, MenuContent, MenuItem} from '@angular/aria/menu';
import {GetAllProfiles} from '../../../services/profile/get-all-profiles';
import {rxResource} from '@angular/core/rxjs-interop';
import {DecimalPipe} from '@angular/common';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {NewProfileComponent} from '../new-profile/new-profile.component';
import {ActionButton} from '../../shared/action-button/action-button';
import {Dialog} from '@angular/cdk/dialog';

@Component({
  selector: 'app-profile-switcher',
  imports: [
    DecimalPipe,
    ActionButton
  ],
  templateUrl: './profile-switcher.html',
  styleUrl: './profile-switcher.scss',
})
export class ProfileSwitcher {
  private getAllProfiles = inject(GetAllProfiles);
  private currentProfile = inject(CurrentProfile);
  private dialog = inject(Dialog);
  newProfile = NewProfileComponent;
  profiles = rxResource({
    stream: () => this.getAllProfiles.getProfiles(),
  })
  select(id: string){
    this.dialog.closeAll();
    this.currentProfile.setProfile(id);
  }
}
