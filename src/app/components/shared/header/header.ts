import {Component, inject} from '@angular/core';
import {Profile} from '../../profile/profile-component/profile';
import {ActionButton} from '../action-button/action-button';
import {EditProfileComponent} from '../../profile/edit-profile/edit-profile.component';
import {CurrentGoal} from '../../../services/goal/current-goal';
import {ProfileSwitcher} from '../../profile/profile-switcher/profile-switcher';
import {SoftDeleteProfileAlert} from '../../profile/soft-delete-profile/soft-delete-profile.component';
import {AddGoal} from '../../goal/add-goal/add-goal';

@Component({
  selector: 'app-header',
  imports: [
    Profile,
    ActionButton,
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private currentGoal = inject(CurrentGoal);
  addGoal = AddGoal;
  editProfile = EditProfileComponent;
  profileSwitcher = ProfileSwitcher;
  deleteProfile = SoftDeleteProfileAlert;
  resetGoal(){
    this.currentGoal.resetGoal();
  }
}
