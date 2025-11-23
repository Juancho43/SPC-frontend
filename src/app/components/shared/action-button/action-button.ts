import {Component, inject, input} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {Dialog} from '@angular/cdk/dialog';
import {ComponentType} from '@angular/cdk/portal';
import {MatChip} from '@angular/material/chips';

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
  dialog = inject(Dialog);

  open() {
    this.dialog.open(this.component());
  }
}
