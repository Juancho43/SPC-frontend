import {Component, inject} from '@angular/core';
import {Header} from './components/shared/header/header';
import {CurrentProfile} from './services/profile/current-profile';
import {GoalComponent} from './components/goal/goal-component/goal';
import {NewProfileComponent} from './components/profile/new-profile/new-profile.component';

@Component({
  selector: 'app-root',
  imports: [Header, GoalComponent, NewProfileComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  getProfile = inject(CurrentProfile);
  profile = this.getProfile.getProfile();

}
