import {Component, computed, inject, input, signal} from '@angular/core';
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
import {Goaleable} from '../../../services/goal/Goaleable';
import {AddGoal} from '../add-goal/add-goal';
import {FullGoalComponent} from '../full-goal-component/full-goal.component';
import {Dialog} from '@angular/cdk/dialog';
import {MatTooltip} from '@angular/material/tooltip';
import {DialogManager} from '../../../services/utils/dialog-manager';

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
    NgClass,
    MatTooltip,
  ],
  templateUrl: './goal.html',
  styleUrl: './goal.scss',
})
export class GoalComponent {
  private currentGoal = inject(CurrentGoal);
  addGoal = AddGoal;
  fullGoal = FullGoalComponent;
  readonly nested = input(0);
  readonly goal = input.required<Goaleable>();
 protected totalPoints = computed(() => {
  return this.currentGoal.totalPoints(this.goal())
 });

 protected lostPoints = computed(() => {
    return this.currentGoal.lostPoints(this.goal());
 });
  show = signal(false);
  completeGoal = CompleteGoalComponent;
  editGoal = EditGoal;
  cancelGoal = CancelGoalComponent;
  protected open() {
    this.show.set(!this.show());
  }
  protected select(){
    this.currentGoal.setGoal(this.goal());
  }
  dialog = inject(DialogManager);

  protected openFullComponent() {
    this.dialog.openDialog(this.fullGoal,{
      hasBackdrop:true,
      backdropClass: 'backdropBackground',
    });
  }
}
