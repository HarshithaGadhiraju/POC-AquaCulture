import { Component, Input } from '@angular/core';
import { FishTank } from '../../../core/models/models';
import { InfoCardComponent } from '../../shared/info-card/info-card';

@Component({
  selector: 'app-feeding-maintenance-tab',
  imports: [InfoCardComponent],
  templateUrl: './feeding-maintenance-tab.html',
  styleUrl: './feeding-maintenance-tab.scss',
})
export class FeedingMaintenanceTabComponent {
  @Input() tank!: FishTank;
}
