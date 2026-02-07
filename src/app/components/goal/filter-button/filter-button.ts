import {Component, computed, inject, input, output, signal} from '@angular/core';
import {MatChip} from '@angular/material/chips';
import {MatIcon} from '@angular/material/icon';
import {NgClass} from '@angular/common';
import {CurrentFilter} from '../../../services/goal/current-filter';

@Component({
  selector: 'app-filter-button',
  imports: [
    MatChip,
    MatIcon,
    NgClass,
  ],
  templateUrl: './filter-button.html',
  styleUrl: './filter-button.scss',
})
export class FilterButton {
  private currentFilterService = inject(CurrentFilter);
  readonly icon = input.required<string>();
  readonly label = input<string>('');
  selected = computed(() =>this.currentFilterService.isSelected(this.label()));

}
