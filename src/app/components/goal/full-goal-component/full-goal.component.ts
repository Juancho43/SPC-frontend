import {Component, computed, inject} from '@angular/core';
import {CurrentGoal} from '../../../services/goal/current-goal';
import {DecimalPipe, NgClass} from '@angular/common';
import {MatChip} from '@angular/material/chips';
import {SubGoal} from '../sub-goal/sub-goal';
import {ProgressiveGoalComponent} from '../../progressiveGoal/progressive-goal-component/progressive-goal-component';

@Component({
  selector: 'app-full-goal-component',
  imports: [
    NgClass,
    DecimalPipe,
    MatChip,
    SubGoal,
    ProgressiveGoalComponent,
  ],
  templateUrl: './full-goal.component.html',
  styleUrl: './full-goal.component.scss',
})
export class FullGoalComponent {
  private currentGoal = inject(CurrentGoal);
  goal = this.currentGoal.getGoal();

  protected totalPoints = computed(() => {
    return this.currentGoal.totalPoints(this.goal()!)
  });

  protected lostPoints = computed(() => {
    return this.currentGoal.lostPoints(this.goal()!);
  });
}
