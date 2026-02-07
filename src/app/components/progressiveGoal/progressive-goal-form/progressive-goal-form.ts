import {Component, input, output, signal} from '@angular/core';
import {  ProgressiveGoalRequest} from '../../../services/goal/Goal';
import {Field, form, max, min, required, validate} from '@angular/forms/signals';
import {deadlineValidator} from '../../goal/goal-form/goal-form';

@Component({
  selector: 'app-progressive-goal-form',
  imports: [
    Field
  ],
  templateUrl: './progressive-goal-form.html',
  styleUrl: './progressive-goal-form.scss',
})
export class ProgressiveGoalForm {
  readonly goalToEdit = input<ProgressiveGoalRequest>();
  progressiveGoal = signal<ProgressiveGoalRequest>({
    amount: 1,
    measureUnit: 'Unidad...',
    goal: {
      name: "Nombre de meta progresiva",
      description: "Descripción de la meta progresiva",
      cost: 1,
      type: "ACUMULATIVA",
      state: "PENDIENTE",
      profileId: "...",
      deadline: new Date()
    }} );
  finalProgressiveGoal = output<ProgressiveGoalRequest>();
  progressiveGoalForm = form(this.progressiveGoal, schemaPath => {
    required(schemaPath.goal.cost, { message: 'El costo es obligatorio' })
    required(schemaPath.goal.name, { message: 'El título es obligatorio' })
    required(schemaPath.measureUnit, { message: 'La unidad es obligatoria' })
    required(schemaPath.amount, { message: 'La cantidad es obligatoria' })
    required(schemaPath.goal.description!, { message: 'La descripción es obligatoria' })
    max(schemaPath.goal.cost, 100, { message: 'El costo máximo es de 100' })
    min(schemaPath.goal.cost, 1, { message: 'El costo minimo es de 1' })
    validate(schemaPath.goal.deadline!, ({value}) => deadlineValidator({value}))
  })

  protected onSubmit($event: SubmitEvent) {
    $event.preventDefault();
    if (this.progressiveGoalForm().valid()) {
      this.finalProgressiveGoal.emit(this.progressiveGoal())
    }
  }
}


