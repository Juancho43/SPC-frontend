import {Component, inject} from '@angular/core';
import {ProgressiveGoalForm} from '../progressive-goal-form/progressive-goal-form';
import {ProgressiveGoalRequest} from '../../../services/goal/Goal';
import {Dialog} from '@angular/cdk/dialog';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {CurrentGoal} from '../../../services/goal/current-goal';
import {NewProgressiveGoalHttp} from '../../../services/progressiveGoal/new-progressive-goal-http.service';
@Component({
  selector: 'app-new-progressive-goal',
  imports: [
    ProgressiveGoalForm
  ],
  templateUrl: './new-progressive-goal.html',
  styleUrl: './new-progressive-goal.scss',
})
export class NewProgressiveGoal {
  private dialog = inject(Dialog);
  newGoal = inject(NewProgressiveGoalHttp)
  profile = inject(CurrentProfile);
  goal = inject(CurrentGoal);
  protected createGoal($event: ProgressiveGoalRequest) {
    const request = $event;
    request.goal.profileId = this.profile.getProfile()()?.id!;
    request.goal.parentGoalId = this.goal.getGoal()()?.id;
    this.newGoal.create(request).subscribe(goal => {
      this.profile.reload();
      this.goal.resetGoal()
      this.dialog.closeAll();
    })
  }
}
