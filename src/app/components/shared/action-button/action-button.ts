import {Component, inject, input} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {Dialog} from '@angular/cdk/dialog';
import {ComponentType} from '@angular/cdk/portal';
import {MatChip} from '@angular/material/chips';
import {DialogManager} from '../../../services/utils/dialog-manager';

@Component({
  selector: 'app-action-button',
  imports: [
    MatIcon,
    MatChip
  ],
  templateUrl: './action-button.html',
  styleUrl: './action-button.scss',
})
export class ActionButton {
  readonly icon = input.required<string>();
  readonly label = input<string>('');
  readonly component = input.required<ComponentType<any>>();
  dialog = inject(DialogManager);

  open() {
    this.dialog.openDialog(this.component(),
      {
        hasBackdrop:true,
        backdropClass: 'backdropBackground',
      });
  }
}
