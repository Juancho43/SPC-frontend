import {Component, inject} from '@angular/core';
import {GoalForm} from '../goal-form/goal-form';
import {GetGoal} from '../../../services/goal/get-goal';
import {rxResource} from '@angular/core/rxjs-interop';
import {Goal, GoalUpdateRequest} from '../../../services/goal/Goal';
import {CurrentGoal} from '../../../services/goal/current-goal';
import {EditGoalRequest} from '../../../services/goal/edit-goal-request.service';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {Dialog} from '@angular/cdk/dialog';

@Component({
  selector: 'app-edit-goal',
  imports: [
    GoalForm
  ],
  templateUrl: './edit-goal.html',
  styleUrl: './edit-goal.scss',
})
export class EditGoal {
  private profile = inject(CurrentProfile);
  private currentGoal = inject(CurrentGoal);
  private getGoal = inject(GetGoal);
  private editGoal = inject(EditGoalRequest);
  private dialog = inject(Dialog);
  goalToEdit = rxResource({
    params : () =>{ return{goalId: this.currentGoal.getGoal()()?.id!}},
    stream: ({params}) => { return this.getGoal.execute(params.goalId)}
  })
  complete(goal: Goal){
    const goalUpdate: GoalUpdateRequest = {
      id: goal.id!,
      profileId:this.profile.getProfile()()!.id!,
      goal:{
        name: goal.title,
        description: goal.description!,
        cost: goal.cost,
        state: goal.state!,
      }
    }
    this.editGoal.execute(goalUpdate).subscribe(res =>{
      this.profile.reload();
      this.currentGoal.resetGoal();
      this.dialog.closeAll();
    });
  }
}
