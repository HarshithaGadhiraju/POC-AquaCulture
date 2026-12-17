import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { TankService } from '../../core/services/tank.service';
import { FeedingRow } from '../../core/models/models';
import { NavbarComponent } from '../../components/navbar/navbar';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-feed',
  imports: [NavbarComponent],
  templateUrl: './feed.html',
  styleUrl: './feed.scss',
})
export class FeedComponent implements OnInit {
  rows: FeedingRow[] = [];

  constructor(private tankService: TankService, private auth: AuthService, private cdr: ChangeDetectorRef, private zone: NgZone) {}

  ngOnInit() {
    const user = this.auth.getUser();
    if (user) {
      this.tankService.getFeedingByUser(user.username).subscribe({
        next: rows => { this.zone.run(() => { this.rows = rows; this.cdr.detectChanges(); }); },
        error: err => console.error(err),
      });
    }
  }

  badgeClass(status: string): string {
    const map: Record<string, string> = {
      'Up to Date': 'badge-up-to-date',
      'Due Soon': 'badge-due-soon',
      'Overdue': 'badge-overdue',
    };
    return map[status] ?? '';
  }
}
