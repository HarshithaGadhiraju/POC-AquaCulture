import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { TankService } from '../../core/services/tank.service';
import { HomeRow } from '../../core/models/models';
import { NavbarComponent } from '../../components/navbar/navbar';

@Component({
  selector: 'app-home',
  imports: [NavbarComponent, DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit {
  user: { username: string; displayName: string } | null = null;
  rows: HomeRow[] = [];

  constructor(private auth: AuthService, private tankService: TankService, private cdr: ChangeDetectorRef, private zone: NgZone) {
    this.user = this.auth.getUser();
  }

  ngOnInit() {
    if (this.user) {
      this.tankService.getHomeData(this.user.username).subscribe({
        next: rows => {
          this.zone.run(() => {
            this.rows = rows;
            this.cdr.detectChanges();
          });
        },
        error: err => console.error(err),
      });
    }
  }
}
