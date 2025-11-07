import {Component, inject, input, signal} from '@angular/core';
import {Goal} from '../../../services/goal/Goal';
import {DecimalPipe} from '@angular/common';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardTitle
} from '@angular/material/card';
import {MatChip} from '@angular/material/chips';
import {ActionButton} from '../../shared/action-button/action-button';
import {CompleteGoalComponent} from '../complete-goal/complete-goal';
import {EditGoal} from '../edit-goal/edit-goal';
import {CancelGoalComponent} from '../cancel-goal/cancel-goal.component';
import {CurrentGoal} from '../../../services/goal/current-goal';
import {NewGoal} from '../new-goal/new-goal';

@Component({
  selector: 'app-goal-component',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardFooter,
    MatChip,
    DecimalPipe,
    MatCardActions,
    ActionButton
  ],
  templateUrl: './goal.html',
  styleUrl: './goal.scss',
})
export class GoalComponent {
  readonly nested = input(0);
  readonly goal = input.required<Goal>();
  private currentGoal = inject(CurrentGoal);
  newGoal = NewGoal;
  completeGoal = CompleteGoalComponent;
  editGoal = EditGoal;
  cancelGoal = CancelGoalComponent;
  show = signal(false);
  protected open() {
    this.show.set(!this.show());
  }
  protected select(){
    this.currentGoal.setGoal(this.goal());
  }

}
