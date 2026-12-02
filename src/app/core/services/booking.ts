import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import {
  BookingItem,
  BookingPage,
  CreateBookingRequest,
  Schedule,
  Seat,
  TrainDetails,
} from '../models/booking-interface';

@Service()
export class Booking {
  private http = inject(HttpClient);
  private readonly API = 'https://trainsapi.stepacademy.ge/api';

  // მატარებელი: განრიგები და ვაგონები
  getTrain(id: number) {
    return this.http.get<{ data: TrainDetails }>(`${this.API}/trains/${id}`);
  }

  // ადგილები: რომელია თავისუფალი კონკრეტულ თარიღზე
  // (პასუხი შეიძლება იყოს სია ან { data: სია })
  getSeats(scheduleId: number, coachId: number, travelDate: string) {
    return this.http.get<Seat[] | { data: Seat[] }>(`${this.API}/seats/availability`, {
      params: { scheduleId, coachId, travelDate },
    });
  }

  // დაჯავშნა
  createBooking(scheduleId: number, seatIds: number[], travelDate: string) {
    const body: CreateBookingRequest = { scheduleId, seatId: seatIds, travelDate };
    return this.http.post(`${this.API}/bookings`, body);
  }

  // ჩემი ჯავშნები
  getMyBookings(page = 1, take = 50) {
    return this.http.get<{ data: BookingPage }>(`${this.API}/bookings`, {
      params: { Page: page, Take: take },
    });
  }

  // ჯავშნები თარიღებით (from / to შეიძლება ცარიელი იყოს)
  filterBookings(from: string, to: string, page = 1, take = 50) {
    const params: Record<string, string | number> = { Page: page, Take: take };
    if (from) params['from'] = from;
    if (to) params['to'] = to;

    return this.http.get<{ data: BookingPage }>(`${this.API}/bookings/filter`, { params });
  }

  // ჯავშნის წაშლა
  deleteBooking(id: number) {
    return this.http.delete(`${this.API}/bookings/${id}`);
  }

  // ერთი ჯავშანი id-ით (დეტალების გვერდისთვის)
  getBooking(id: number) {
    return this.http.get<{ data: BookingItem }>(`${this.API}/bookings/${id}`);
  }

  // ჯავშნის თარიღის შეცვლა
  updateBookingDate(id: number, travelDate: string) {
    return this.http.put(`${this.API}/bookings/${id}`, { travelDate });
  }

  // განრიგი id-ით (საიდანაც ვიგებთ trainId-ს, მატარებლის სურათისთვის)
  getSchedule(id: number) {
    return this.http.get<{ data: Schedule }>(`${this.API}/schedules/${id}`);
  }
}
