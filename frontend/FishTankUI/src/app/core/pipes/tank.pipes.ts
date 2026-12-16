import { Pipe, PipeTransform } from '@angular/core';
import { FishTank } from '../models/models';

@Pipe({ name: 'statusCount' })
export class StatusCountPipe implements PipeTransform {
  transform(tanks: FishTank[], status: string): number {
    return tanks.filter(t => t.status === status).length;
  }
}

@Pipe({ name: 'healthyCount' })
export class HealthyCountPipe implements PipeTransform {
  transform(tanks: FishTank[]): number {
    return tanks.filter(t => t.status === 'Healthy').length;
  }
}
