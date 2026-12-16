import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FishTank } from '../models/models';

const API_URL = 'http://localhost:5215/api/fishtanks';

@Injectable({ providedIn: 'root' })
export class TankService {
  constructor(private http: HttpClient) {}

  getTanksByUser(username: string): Observable<FishTank[]> {
    return this.http.get<FishTank[]>(`${API_URL}?owner=${username}`);
  }

  getTankById(id: string): Observable<FishTank> {
    return this.http.get<FishTank>(`${API_URL}/${id}`);
  }
}
