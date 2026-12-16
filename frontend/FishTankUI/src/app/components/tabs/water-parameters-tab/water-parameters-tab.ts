import { Component, Input } from '@angular/core';
import { FishTank } from '../../../core/models/models';
import { InfoCardComponent } from '../../shared/info-card/info-card';

@Component({
  selector: 'app-water-parameters-tab',
  imports: [InfoCardComponent],
  templateUrl: './water-parameters-tab.html',
  styleUrl: './water-parameters-tab.scss',
})
export class WaterParametersTabComponent {
  @Input() tank!: FishTank;
}
