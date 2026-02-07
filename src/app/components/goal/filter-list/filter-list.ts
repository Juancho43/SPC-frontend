import {Component, input, output} from '@angular/core';
import {FilterButton} from '../filter-button/filter-button';

@Component({
  selector: 'app-filter-list',
  imports: [
    FilterButton
  ],
  templateUrl: './filter-list.html',
  styleUrl: './filter-list.scss',
})
export class FilterList {
  readonly filters = input.required<{label:string, icon:string}[]>();
  reset = input<boolean>(false)
  currentFilter = output<string>();
  resetFilter = output<void>();
}
