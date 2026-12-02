import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { TrainListResponse } from '../models/trains-interface';

@Service()
export class TrainService {
  private http = inject(HttpClient);
  private readonly API_BASE_URL = 'https://trainsapi.stepacademy.ge/api/trains';

  getAllTrains() {
    return this.http.get<TrainListResponse>(this.API_BASE_URL);
  }

  getFilteredTrains(origin: string, destination: string) {
    return this.http.get<TrainListResponse>(
      `${this.API_BASE_URL}/filter?origin=${origin}&destination=${destination}`,
    );
  }
}
