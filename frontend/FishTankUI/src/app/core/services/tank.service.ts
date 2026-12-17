import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FishTank, FeedingRow, HomeRow } from '../models/models';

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

  getFeedingByUser(username: string): Observable<FeedingRow[]> {
    return this.http.get<FeedingRow[]>(`${API_URL}/feeding?owner=${username}`);
  }

  getHomeData(username: string): Observable<HomeRow[]> {
    return this.http.get<HomeRow[]>(`${API_URL}/home?owner=${username}`);
  }
}
