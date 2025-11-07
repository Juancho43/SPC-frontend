import {Component, inject} from '@angular/core';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {CurrentGoal} from '../../../services/goal/current-goal';
import {CancelGoal} from '../../../services/goal/cancel-goal';
import {Dialog} from '@angular/cdk/dialog';

@Component({
  selector: 'app-cancel-goal',
  imports: [],
  templateUrl: './cancel-goal.component.html',
  styleUrl: './cancel-goal.component.scss',
})
export class CancelGoalComponent {
  private profile = inject(CurrentProfile);
  private goal = inject(CurrentGoal);
  private service = inject(CancelGoal);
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
