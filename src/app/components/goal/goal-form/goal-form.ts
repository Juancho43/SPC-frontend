import {Component, effect, input, linkedSignal, output} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Goal} from '../../../services/goal/Goal';
import {Field, form, max, maxLength, min, required} from '@angular/forms/signals';

@Component({
  selector: 'app-goal-component-form',
  imports: [
    ReactiveFormsModule,
    Field
  ],
  templateUrl: './goal-form.html',
  styleUrl: './goal-form.scss',
})
export class GoalForm {
  readonly goalToEdit = input<Goal>();
  finalGoal = output<Goal>();
  goal = linkedSignal(()=>this.goalToEdit() ?? {title: 'Ejemplo', cost: 1, description: 'Ejemplo...'} as Goal);

  goalSignalForm = form(this.goal, schemaPath =>{
    required(schemaPath.cost, { message: 'El costo es obligatorio' })
    required(schemaPath.title, { message: 'El título es obligatorio' })
    required(schemaPath.description!, { message: 'La descripción es obligatoria' })
    max(schemaPath.cost, 100, { message: 'El costo máximo es de 100' })
    min(schemaPath.cost, 1, { message: 'El costo minimo es de 1' })

  })

}
