import { Component, Input } from '@angular/core';
import { FishTank } from '../../../core/models/models';

@Component({
  selector: 'app-fish-details-tab',
  templateUrl: './fish-details-tab.html',
  styleUrl: './fish-details-tab.scss',
})
export class FishDetailsTabComponent {
  @Input() tank!: FishTank;
}
