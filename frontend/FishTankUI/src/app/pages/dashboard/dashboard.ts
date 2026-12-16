import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { TankService } from '../../core/services/tank.service';
import { FishTank } from '../../core/models/models';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FishTankCardComponent } from '../../components/fish-tank-card/fish-tank-card';
import { StatusCountPipe, HealthyCountPipe } from '../../core/pipes/tank.pipes';

@Component({
  selector: 'app-dashboard',
  imports: [NavbarComponent, FishTankCardComponent, StatusCountPipe, HealthyCountPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit {
  user: { username: string; displayName: string } | null = null;
  tanks: FishTank[] = [];

  constructor(private auth: AuthService, private tankService: TankService, private router: Router) {
    this.user = this.auth.getUser();
  }

  ngOnInit() {
    if (!this.user) { this.router.navigate(['/login']); return; }
    this.tanks = this.tankService.getTanksByUser(this.user.username);
  }

  goToDetails(tankId: string) {
    this.router.navigate(['/tank', tankId]);
  }
}
