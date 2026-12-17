import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TankService } from '../../core/services/tank.service';
import { FishTank } from '../../core/models/models';
import { NavbarComponent } from '../../components/navbar/navbar';
import { OverviewTabComponent } from '../../components/tabs/overview-tab/overview-tab';
import { WaterParametersTabComponent } from '../../components/tabs/water-parameters-tab/water-parameters-tab';
import { FishDetailsTabComponent } from '../../components/tabs/fish-details-tab/fish-details-tab';
import { FeedingMaintenanceTabComponent } from '../../components/tabs/feeding-maintenance-tab/feeding-maintenance-tab';
import { AlertsHistoryTabComponent } from '../../components/tabs/alerts-history-tab/alerts-history-tab';

@Component({
  selector: 'app-tank-details',
  imports: [NavbarComponent, OverviewTabComponent, WaterParametersTabComponent, FishDetailsTabComponent, FeedingMaintenanceTabComponent, AlertsHistoryTabComponent],
  templateUrl: './tank-details.html',
  styleUrl: './tank-details.scss',
})
export class TankDetailsComponent implements OnInit {
  tank: FishTank | undefined;
  activeTab = 0;

  tabs = ['Overview', 'Water Parameters', 'Fish Details', 'Feeding & Maintenance', 'Alerts & History'];

  constructor(private route: ActivatedRoute, private tankService: TankService, private router: Router, private cdr: ChangeDetectorRef, private zone: NgZone) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.router.navigate(['/dashboard']); return; }
    this.tankService.getTankById(id).subscribe({
      next: tank => { this.zone.run(() => { this.tank = tank; this.cdr.detectChanges(); }); },
      error: () => this.router.navigate(['/dashboard']),
    });
  }

  goBack() {
    this.router.navigate(['/fish-tanks']);
  }
}
