import {Component, input, linkedSignal, output } from '@angular/core';
import {Profile} from '../../../services/profile/Profile';
import {Field, form, maxLength, minLength} from '@angular/forms/signals';
@Component({
  selector: 'app-profile-component-form',
  imports: [
    Field,
  ],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.scss',
})
export class ProfileForm {
  readonly profileToEdit = input<Profile>();
  profile = linkedSignal<Profile>(() => this.profileToEdit() ?? { name: 'Guest' });
  finalProfile = output<Profile>();

  profileFormSignal = form(this.profile, schemaPath =>{
    minLength(schemaPath.name, 2, { message: 'El nombre debe ser minimo de 2 caracteres' })
    maxLength(schemaPath.name, 20, { message: 'El nombre debe ser máximo de 20 caracteres' })
  });

  onSubmit(event: SubmitEvent){
    event.preventDefault();
    if(this.profileFormSignal().valid()){
      this.finalProfile.emit(this.profile());
    }
  }
}
