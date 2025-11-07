import {Component, inject} from '@angular/core';
import {Profile} from '../../profile/profile-component/profile';
import {ActionButton} from '../action-button/action-button';
import {NewGoal} from '../../goal/new-goal/new-goal';
import {EditProfileComponent} from '../../profile/edit-profile/edit-profile.component';
import {CurrentGoal} from '../../../services/goal/current-goal';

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
  editProfile = EditProfileComponent;
  newGoal = NewGoal;
  resetGoal(){
    this.currentGoal.resetGoal();
  }
}
