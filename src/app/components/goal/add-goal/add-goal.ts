import { Component } from '@angular/core';
import {NewGoal} from '../new-goal/new-goal';
import {NewProgressiveGoal} from '../../progressiveGoal/new-progressive-goal/new-progressive-goal';
import {ActionButton} from '../../shared/action-button/action-button';

@Component({
  selector: 'app-add-goal',
  imports: [
    ActionButton
  ],
  templateUrl: './add-goal.html',
  styleUrl: './add-goal.scss',
})
export class AddGoal {
  newGoal = NewGoal;
  newProgressiveGoal = NewProgressiveGoal;
}
