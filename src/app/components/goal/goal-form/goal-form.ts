import {Component, effect, input, output} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Goal} from '../../../services/goal/Goal';

@Component({
  selector: 'app-goal-component-form',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './goal-form.html',
  styleUrl: './goal-form.scss',
})
export class GoalForm {
  readonly goalToEdit = input<Goal>();
  finalGoal = output<Goal>();

  goalForm = new FormGroup({
    title: new FormControl('', Validators.required),
    description: new FormControl(''),
    cost: new FormControl(0, [Validators.required, Validators.min(1), Validators.max(100)]),
  })

  constructor() {
    effect(() => {
      if(this.goalToEdit()) this.toForm();
    });
  }

  onSubmit() {
    if (this.goalForm.valid) {
      this.finalGoal.emit(this.toGoalData());
    }
  }

  private toForm(){
    this.goalForm.setValue({
      title: this.goalToEdit()?.title || '',
      description: this.goalToEdit()?.description || '',
      cost: this.goalToEdit()?.cost || 0,
    });
  }

  private toGoalData(): Goal {
    return {
      id: this.goalToEdit()?.id || undefined,
      profileId: this.goalToEdit()?.profileId! || undefined,
      parentGoal: this.goalToEdit()?.parentGoal! || undefined,
      title: this.goalForm.value.title || '',
      description: this.goalForm.value.description || '',
      cost: this.goalForm.value.cost || 0,
      state: this.goalToEdit()?.state || 'PENDIENTE',
    }
  }
}
