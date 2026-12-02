import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { StationListResponse } from '../models/stations-interface';

@Service()
export class StationService {
  private http = inject(HttpClient);
  private readonly API_BASE_URL = 'https://trainsapi.stepacademy.ge/api/stations';

  getAllStations() {
    return this.http.get<StationListResponse>(this.API_BASE_URL);
  }

  getFromStations(id: string) {
    return this.http.get<StationListResponse>(`${this.API_BASE_URL}/from/${id}`);
  }

  getToStations(id: string) {
    return this.http.get<StationListResponse>(`${this.API_BASE_URL}/to/${id}`);
  }
}
