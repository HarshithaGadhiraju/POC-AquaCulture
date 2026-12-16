import { Injectable } from '@angular/core';
import { MOCK_TANKS } from './mock-data';
import { FishTank } from '../models/models';

@Injectable({ providedIn: 'root' })
export class TankService {
  getTanksByUser(username: string): FishTank[] {
    return MOCK_TANKS.filter(t => t.owner === username);
  }

  getTankById(id: string): FishTank | undefined {
    return MOCK_TANKS.find(t => t.id === id);
  }
}
