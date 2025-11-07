import {Component, effect, input, output} from '@angular/core';
import {Profile} from '../../../services/profile/Profile';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-profile-component-form',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.scss',
})
export class ProfileForm {
  readonly profileToEdit = input<Profile>();
  finalProfile = output<Profile>();
  profileForm = new FormGroup({
    name: new FormControl('Guest', [Validators.required, Validators.maxLength(20)]),
  })

  constructor() {
    effect(() => {
      if(this.profileToEdit()) this.toForm();
    });
  }

  protected onSubmit() {
    if (this.profileForm.valid){
      this.finalProfile.emit(this.toProfileData());
    }
  }

  private toForm(){
    this.profileForm.setValue({
      name: this.profileToEdit()?.name || '',
    });
  }

  private toProfileData(): Profile {
    return {
      id: this.profileToEdit()?.id || undefined,
      name: this.profileForm.value.name || '',
    }
  }
}
