import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Booking } from '../../../core/services/booking';
import { BookingItem } from '../../../core/models/booking-interface';
import { Toast } from '../../../core/services/toast';

@Component({
  imports: [RouterModule, DatePipe],
  selector: 'app-booking-detail',
  styleUrl: './booking-detail.css',
  templateUrl: './booking-detail.html',
})
export class BookingDetail implements OnInit {
  private booking = inject(Booking);
  private toast = inject(Toast);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  item = signal<BookingItem | null>(null);
  thumbnail = signal('');
  loading = signal(true);
  saving = signal(false);

  // თარიღის შეცვლის ბლოკი ღიაა თუ არა
  editing = signal(false);
  newDate = signal('');

  // დღევანდელი თარიღი (წარსული თარიღის არჩევა არ შეიძლება)
  today = new Date().toISOString().slice(0, 10);

  ngOnInit() {
    // ჯავშნის id მოდის URL-დან: /profile/my-bookings/:id
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.booking.getBooking(id).subscribe({
      next: (response) => {
        this.item.set(response.data);
        this.loading.set(false);
        this.loadThumbnail(response.data.scheduleId);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.show(err.error?.detail ?? 'Booking not found.', 'error');
      },
    });
  }

  // მატარებლის სურათი: ჯავშანი -> განრიგი (trainId) -> მატარებელი (thumbnail)
  private loadThumbnail(scheduleId: number) {
    this.booking.getSchedule(scheduleId).subscribe({
      next: (schedule) => {
        this.booking.getTrain(schedule.data.trainId).subscribe({
          next: (train) => this.thumbnail.set(train.data.thumbnail),
        });
      },
    });
  }

  // ===== თარიღის შეცვლა =====
  openEdit() {
    const current = this.item()?.travelDate.slice(0, 10) ?? '';
    // წარსული თარიღი ველში არ ჩავწეროთ
    this.newDate.set(current >= this.today ? current : '');
    this.editing.set(true);
  }

  cancelEdit() {
    this.editing.set(false);
  }

  saveDate() {
    const item = this.item();
    if (!item || !this.newDate()) return;

    this.saving.set(true);
    this.booking.updateBookingDate(item.id, this.newDate()).subscribe({
      next: () => {
        this.saving.set(false);
        this.editing.set(false);
        // ეკრანზე ახალ თარიღს ვაჩვენებთ
        this.item.set({ ...item, travelDate: this.newDate() });
        this.toast.show('Travel date updated!', 'success');
      },
      error: (err) => {
        this.saving.set(false);
        this.toast.show(err.error?.detail ?? 'Could not update the date.', 'error');
      },
    });
  }

  // ===== წაშლა =====
  deleteBooking() {
    const item = this.item();
    if (!item) return;

    this.booking.deleteBooking(item.id).subscribe({
      next: () => {
        this.toast.show('Booking deleted.', 'success');
        this.router.navigate(['/profile/my-bookings']);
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
