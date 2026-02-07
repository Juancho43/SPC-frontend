import {Component, inject} from '@angular/core';
import {GoalForm} from '../goal-form/goal-form';
import {NewGoalRequest} from '../../../services/goal/new-goal.service';
import {Goal} from '../../../services/goal/Goal';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {Dialog} from '@angular/cdk/dialog';
import {CurrentGoal} from '../../../services/goal/current-goal';

@Component({
  selector: 'app-new-goal-component',
  imports: [
    GoalForm
  ],
  templateUrl: './new-goal.html',
  styleUrl: './new-goal.scss',
})
export class NewGoal {
  private dialog = inject(Dialog);
  newGoal = inject(NewGoalRequest)
  profile = inject(CurrentProfile);
  goal = inject(CurrentGoal);
  createGoal(goal: Goal){
    goal.profileId = this.profile.getProfile()()?.id!;
    const request = {
      deadline: goal.deadline,
      name: goal.title,
      description: goal.description,
      cost: goal.cost,
      state: 'PENDIENTE',
      profileId: goal.profileId!,
     parentGoalId: this.goal.getGoal()()?.id ?? undefined
    }
    if (goal.parentGoal){
      request.parentGoalId = goal.parentGoal.id;
    }
    this.newGoal.create(request).subscribe(()=>{
      this.profile.reload();
      this.goal.resetGoal()
      this.dialog.closeAll();
    });
  }
}
