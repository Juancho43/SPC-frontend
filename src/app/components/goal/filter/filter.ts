import {Component, computed, inject, signal} from '@angular/core';
import {FilterList} from '../filter-list/filter-list';
import {GetGoalStates} from '../../../services/goal/get-goal-states';
import {rxResource} from '@angular/core/rxjs-interop';
import {GoalFilter} from '../../../services/goal/GoalFilter';
import {FilterButton} from '../filter-button/filter-button';
import {CurrentFilter} from '../../../services/goal/current-filter';
import {GetGoalsByState} from '../../../services/goal/get-goals-by-state';

@Component({
  selector: 'app-filter',
  imports: [
    FilterList,
  ],
  templateUrl: './filter.html',
  styleUrl: './filter.scss',
})
export class Filter {
  private currentFilter= inject(CurrentFilter);
  sortFilters = this.currentFilter.filters;
  goalStateFilters = this.currentFilter.goalStatesFilter;

  protected setGoalStateFilter($event: string) {
    this.currentFilter.setFilter($event);
  }

  protected setFilter($event: string) {
    this.currentFilter.setSortFilter($event);
  }

  protected resetGoalStateFilter() {
    this.currentFilter.resetFilter();
  }
}
