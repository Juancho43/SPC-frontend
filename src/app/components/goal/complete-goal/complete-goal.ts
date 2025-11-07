import {Component, inject} from '@angular/core';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {CurrentGoal} from '../../../services/goal/current-goal';
import {CompleteGoal} from '../../../services/goal/complete-goal';
import {Dialog} from '@angular/cdk/dialog';
@Component({
  selector: 'app-complete-goal',
  imports: [],
  templateUrl: './complete-goal.html',
  styleUrl: './complete-goal.scss',
})
export class CompleteGoalComponent {
  private profile = inject(CurrentProfile);
  private goal = inject(CurrentGoal);
  private service = inject(CompleteGoal);
  private dialog = inject(Dialog);

  constructor() {
    const request = {
      profileId: this.profile.getProfile()()!.id!,
      goalId: this.goal.getGoal()()!.id!
    }
    this.service.execute(request).subscribe(() => {
      this.profile.reload();
      this.goal.resetGoal();
      this.dialog.closeAll();
    });
  }

}
