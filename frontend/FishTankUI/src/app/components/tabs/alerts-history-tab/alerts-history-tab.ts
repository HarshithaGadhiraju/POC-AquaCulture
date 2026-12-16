import { Component, Input } from '@angular/core';
import { FishTank } from '../../../core/models/models';

@Component({
  selector: 'app-alerts-history-tab',
  templateUrl: './alerts-history-tab.html',
  styleUrl: './alerts-history-tab.scss',
})
export class AlertsHistoryTabComponent {
  @Input() tank!: FishTank;
}
