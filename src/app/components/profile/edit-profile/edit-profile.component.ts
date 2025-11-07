import {Component, inject} from '@angular/core';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {EditProfile} from '../../../services/profile/edit-profile';
import {ProfileForm} from '../profile-form/profile-form';
import {Dialog} from '@angular/cdk/dialog';
import {Profile} from '../../../services/profile/Profile';

@Component({
  selector: 'app-edit-profile-component',
  imports: [
    ProfileForm
  ],
  templateUrl: './edit-profile.component.html',
  styleUrl: './edit-profile.component.scss',
})
export class EditProfileComponent {
  private profile = inject(CurrentProfile);
  private service = inject(EditProfile);
  profileToEdit = this.profile.getProfile();
  private dialog = inject(Dialog);
  complete(profile: Profile){
    this.service.execute({
      id: profile.id!,
      name: profile.name,
    }).subscribe(r =>{
      this.profile.reload();
      this.dialog.closeAll();
    });
  }
}
