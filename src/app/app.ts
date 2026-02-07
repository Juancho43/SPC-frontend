import {Component, computed, inject, linkedSignal} from '@angular/core';
import {Header} from './components/shared/header/header';
import {CurrentProfile} from './services/profile/current-profile';
import {GoalComponent} from './components/goal/goal-component/goal';
import {Loader} from './components/shared/loader/loader';
import {BackendHealth} from './services/utils/backend-health.service';
import {rxResource} from '@angular/core/rxjs-interop';
import {ProfileSwitcher} from './components/profile/profile-switcher/profile-switcher';
import {Filter} from './components/goal/filter/filter';
import {CurrentFilter} from './services/goal/current-filter';
import {GetGoalsByState} from './services/goal/get-goals-by-state';
import {JsonPipe} from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [Header, GoalComponent, Loader, ProfileSwitcher, Filter],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private backend = inject(BackendHealth);
  private currentFilter = inject(CurrentFilter);
  getProfile = inject(CurrentProfile);
  getFilteredGoals = inject(GetGoalsByState);
  goalsResource = rxResource({
    params: () => {
      return{
        state: this.currentFilter.currentFilter(),
        order: this.currentFilter.sortFilter()
      }
    },
    stream: ({params}) => this.getFilteredGoals.execute(params.state, params.order)
  });
  health = rxResource({
    stream: () => this.backend.checkHealth(),
  })
  profile = this.getProfile.getProfile();
  hasFilter = this.currentFilter.hasFilter;
  goals = linkedSignal( () => {
      if(!this.hasFilter()){
        return this.profile()?.goals ??  [];
      }else{
        return this.goalsResource.isLoading() || this.goalsResource.error() ? [] : this.goalsResource.value()! ;
      }
    }
  )
  reload(){
    this.health.reload();
  }
}
