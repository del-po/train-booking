import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Booking } from '../../../core/services/booking';
import { BookingItem } from '../../../core/models/booking-interface';
import { Toast } from '../../../core/services/toast';

@Component({
  imports: [RouterModule, DatePipe],
  selector: 'app-my-bookings',
  styleUrl: './my-bookings.css',
  templateUrl: './my-bookings.html',
})
export class MyBookings implements OnInit {
  private booking = inject(Booking);
  private toast = inject(Toast);

  bookings = signal<BookingItem[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.loadAll();
  }

  // ყველა ჯავშანი
  loadAll() {
    this.loading.set(true);
    this.booking.getMyBookings().subscribe({
      next: (response) => {
        this.bookings.set(response.data.items);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.show(err.error?.detail ?? 'Could not load bookings.', 'error');
      },
    });
  }

  // ფილტრი თარიღებით
  filter(from: string, to: string) {
    if (!from && !to) {
      this.loadAll();
      return;
    }

    this.loading.set(true);
    this.booking.filterBookings(from, to).subscribe({
      next: (response) => {
        this.bookings.set(response.data.items);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.show(err.error?.detail ?? 'Could not filter bookings.', 'error');
      },
    });
  }

  // წაშლა
  delete(item: BookingItem) {
    this.booking.deleteBooking(item.id).subscribe({
      next: () => {
        // სიიდან ვაქრობთ წაშლილ ჯავშანს
        this.bookings.set(this.bookings().filter((b) => b.id !== item.id));
        this.toast.show('Booking deleted.', 'success');
      },
      error: (err) => {
        this.toast.show(err.error?.detail ?? 'Could not delete booking.', 'error');
      },
    });
  }

  formatTime(time: string) {
    return time.slice(0, 5);
  }
}
