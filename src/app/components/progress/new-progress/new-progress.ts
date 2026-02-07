import { Component } from '@angular/core';
import {ProgressForm} from '../progress-form/progress-form';

@Component({
  selector: 'app-new-progress',
  imports: [
    ProgressForm
  ],
  templateUrl: './new-progress.html',
  styleUrl: './new-progress.scss',
})
export class NewProgress {

}
