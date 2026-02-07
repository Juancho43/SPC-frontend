import {computed, inject, Injectable, signal} from '@angular/core';
import {GetGoalStates} from './get-goal-states';
import {GoalFilter} from './GoalFilter';
import {rxResource} from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class CurrentFilter {
  private goalStatesHttp = inject(GetGoalStates);
  private goalStates = rxResource({
    stream : () => this.goalStatesHttp.execute(),
  })

  filters = computed<GoalFilter[]>(()=>[
    {label:'Ascendente',icon:'arrow_drop_up'},
    {label:'Descentente',icon:'arrow_drop_down'}
  ]);

  goalStatesFilter = computed<GoalFilter[]>(() => {
      if(!this.goalStates.isLoading() && !this.goalStates.error()) {
        return  this.goalStates.value()!.map(state => ({label: state, icon: 'filter_alt'}))
      } else{
        return []
      }
    }
  );

  currentFilter= signal<string>('none');
  sortFilter = signal<string>('none');

  isSelected(filter: string): boolean {
    return (this.currentFilter() === filter || this.sortFilter() === filter);
  }
  setFilter(filter: string) {
    this.currentFilter.set(filter);
  }

  resetFilter() {
    this.currentFilter.set('none');
    this.sortFilter.set('none');
  }

  setSortFilter(filter: string) {
    this.sortFilter.set(filter);
  }
  hasFilter = computed(()=>
    this.currentFilter() !== 'none' || this.sortFilter() !== 'none'
  );
}
