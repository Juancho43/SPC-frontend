import {Component, inject} from '@angular/core';
import {ProfileForm} from '../profile-form/profile-form';
import {Profile} from '../../../services/profile/Profile';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {Dialog} from '@angular/cdk/dialog';
import {NewProfile} from '../../../services/profile/new-profile';

@Component({
  selector: 'app-new-profile-component',
  imports: [
    ProfileForm
  ],
  standalone:true,
  templateUrl: './new-profile.component.html',
  styleUrl: './new-profile.component.scss',
})
export class NewProfileComponent {
  private service = inject(NewProfile);
  private currentProfile = inject(CurrentProfile);
  private dialog = inject(Dialog);
  protected complete($event: Profile) {
    this.service.execute({
      name: $event.name,
    }).subscribe(r => {
        this.currentProfile.setProfile(r.id!);
        this.dialog.closeAll();
      }
    );
  };
}


