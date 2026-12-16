import { Component, Input } from '@angular/core';
import { FishTank } from '../../../core/models/models';
import { InfoCardComponent } from '../../shared/info-card/info-card';

@Component({
  selector: 'app-overview-tab',
  imports: [InfoCardComponent],
  templateUrl: './overview-tab.html',
  styleUrl: './overview-tab.scss',
})
export class OverviewTabComponent {
  @Input() tank!: FishTank;
}
