import {Component, computed, inject, input, signal} from '@angular/core';
import {Goal} from '../../../services/goal/Goal';
import {DecimalPipe, NgClass} from '@angular/common';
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
    ActionButton,
    NgClass
  ],
  templateUrl: './goal.html',
  styleUrl: './goal.scss',
})
export class GoalComponent {
  private currentGoal = inject(CurrentGoal);
  readonly nested = input(0);
  readonly goal = input.required<Goal>();
  protected totalPoints = computed(() => {
    const root = this.goal();
    const sum = (g?: Goal): number => {
      if (!g) return 0;
      let total = g.earnedPoints ?? 0;
      if (g.goals && g.goals.length) {
        for (const child of g.goals) {
          total += sum(child);
        }
      }
      return total;
    };
    return sum(root);
  })
  protected lostPoints = computed(() => {
    const root = this.goal();
    const sum = (g?: Goal): number => {
      if (!g) return 0;
      let total = g.penaltyApplied ?? 0;
      if (g.goals && g.goals.length) {
        for (const child of g.goals) {
          total += sum(child);
        }
      }
      return total;
    };
    return sum(root);
  });
  show = signal(false);
  newGoal = NewGoal;
  completeGoal = CompleteGoalComponent;
  editGoal = EditGoal;
  cancelGoal = CancelGoalComponent;
  protected open() {
    this.show.set(!this.show());
  }
  protected select(){
    this.currentGoal.setGoal(this.goal());
  }

}
