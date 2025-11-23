import {Component, computed, inject} from '@angular/core';
import {Header} from './components/shared/header/header';
import {CurrentProfile} from './services/profile/current-profile';
import {GoalComponent} from './components/goal/goal-component/goal';
import {NewProfileComponent} from './components/profile/new-profile/new-profile.component';
import {init} from '@neutralinojs/lib';
import BentoGrid from "@bentogrid/core";
import {Loader} from './components/shared/loader/loader';
import {BackendHealth} from './services/utils/backend-health.service';
import {rxResource} from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-root',
  imports: [Header, GoalComponent, NewProfileComponent, Loader],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private backend = inject(BackendHealth);
  getProfile = inject(CurrentProfile);
  profile = this.getProfile.getProfile();
  health = rxResource({
    stream: () => this.backend.checkHealth(),
  })
  reload(){
    this.health.reload();
    this.getProfile.reload();
  }
}
