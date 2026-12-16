import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FishTank } from '../../core/models/models';

@Component({
  selector: 'app-fish-tank-card',
  templateUrl: './fish-tank-card.html',
  styleUrl: './fish-tank-card.scss',
})
export class FishTankCardComponent {
  @Input() tank!: FishTank;
  @Output() viewDetails = new EventEmitter<string>();
}
