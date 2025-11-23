import {Component, inject} from '@angular/core';
import {ProfileForm} from '../profile-form/profile-form';
import {EditProfile} from '../../../services/profile/edit-profile';
import {Profile} from '../../../services/profile/Profile';
import {CurrentProfile} from '../../../services/profile/current-profile';
import {Dialog} from '@angular/cdk/dialog';
import {NewProfile} from '../../../services/profile/new-profile';
import {Localstorage} from '../../../services/utils/localstorage';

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
  private localstorage = inject(Localstorage);
  private currentProfile = inject(CurrentProfile);
  private dialog = inject(Dialog);
  protected complete($event: Profile) {
    this.service.execute({
      name: $event.name,
    }).subscribe(r => {
        this.localstorage.set('profileId', r.id!).subscribe();

        this.dialog.closeAll();
        this.currentProfile.reload();
        console.log('New profile created with ID:', r.id)
      }
    );
  };
}


