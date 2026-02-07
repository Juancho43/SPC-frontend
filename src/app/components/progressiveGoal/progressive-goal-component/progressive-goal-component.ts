import { Component } from '@angular/core';
import {ActionButton} from '../../shared/action-button/action-button';
import {NewProgress} from '../../progress/new-progress/new-progress';
import {ProgressComponent} from '../../progress/progress-component/progress-component';

@Component({
  selector: 'app-progressive-goal-component',
  imports: [
    ActionButton,
    ProgressComponent
  ],
  templateUrl: './progressive-goal-component.html',
  styleUrl: './progressive-goal-component.scss',
})
export class ProgressiveGoalComponent {

  protected readonly addProgress = NewProgress;
}
