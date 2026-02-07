import {Component, input} from '@angular/core';
import {Goaleable} from '../../../services/goal/Goaleable';
import {DecimalPipe} from '@angular/common';
import {MatChip} from '@angular/material/chips';
import {ActionButton} from '../../shared/action-button/action-button';
import {NewProgress} from '../../progress/new-progress/new-progress';
import {ProgressiveGoalComponent} from '../../progressiveGoal/progressive-goal-component/progressive-goal-component';

@Component({
  selector: 'app-sub-goal',
  imports: [
    DecimalPipe,
    MatChip,
    ActionButton,
    ProgressiveGoalComponent
  ],
  templateUrl: './sub-goal.html',
  styleUrl: './sub-goal.scss',
})
export class SubGoal {
   readonly goal = input.required<Goaleable>();
}
