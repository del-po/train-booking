import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Auth } from '../../core/services/auth';
import { Toast } from '../../core/services/toast';
import { Booking } from '../../core/services/booking';
import { Coach, Schedule, Seat } from '../../core/models/booking-interface';

@Component({
  imports: [RouterModule, Header, Footer],
  selector: 'app-book',
  styleUrl: './book.css',
  templateUrl: './book.html',
})
export class Book implements OnInit {
  private booking = inject(Booking);
  private auth = inject(Auth);
  private toast = inject(Toast);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // ნაბიჯების სახელები (სტეპერისთვის)
  steps = ['Coach', 'Date', 'Seats', 'Confirm'];

  // მიმდინარე ნაბიჯი: 1 = ვაგონი, 2 = თარიღი, 3 = ადგილები, 4 = დადასტურება
  step = signal(1);

  // მონაცემები API-დან
  schedule = signal<Schedule | null>(null);
  coaches = signal<Coach[]>([]);
  seats = signal<Seat[]>([]);

  // მომხმარებლის არჩევანი
  selectedCoach = signal<Coach | null>(null);
  travelDate = signal('');
  selectedSeats = signal<Seat[]>([]);

  loading = signal(false);

  // დღევანდელი თარიღი (წარსული თარიღის არჩევა არ შეიძლება)
  today = new Date().toISOString().slice(0, 10);

  // ჯამური ფასი = ერთი ადგილის ფასი × არჩეული ადგილების რაოდენობა
  totalPrice = computed(() => (this.selectedCoach()?.price ?? 0) * this.selectedSeats().length);

  ngOnInit() {
    // დაჯავშნა მხოლოდ შესულ მომხმარებელს შეუძლია
    if (!this.auth.isLoggedIn()) {
      this.toast.show('Please sign in to book a ticket.', 'error');
      this.router.navigate(['/auth/login']);
      return;
    }

    // scheduleId და trainId მოდის URL-დან: /book?scheduleId=3&trainId=2
    const params = this.route.snapshot.queryParamMap;
    const scheduleId = Number(params.get('scheduleId'));
    const trainId = Number(params.get('trainId'));

    this.loading.set(true);

    this.booking.getTrain(trainId).subscribe({
      next: (response) => {
        const train = response.data;
        this.schedule.set(train.schedules.find((s) => s.id === scheduleId) ?? null);
        this.coaches.set(train.coaches);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.show('Could not load the train.', 'error');
      },
    });
  }

  // ===== ნაბიჯი 1: ვაგონი =====
  chooseCoach(coach: Coach) {
    this.selectedCoach.set(coach);
    this.selectedSeats.set([]);
    this.step.set(2);
  }

  // ===== ნაბიჯი 2: თარიღი =====
  setDate(value: string) {
    this.travelDate.set(value);
  }

  continueToSeats() {
    const schedule = this.schedule();
    const coach = this.selectedCoach();
    if (!schedule || !coach || !this.travelDate()) return;

    this.selectedSeats.set([]);
    this.loading.set(true);

    this.booking.getSeats(schedule.id, coach.id, this.travelDate()).subscribe({
      next: (response) => {
        // პასუხი შეიძლება იყოს სია ან { data: სია }
        const list = Array.isArray(response) ? response : response.data;
        // ადგილებს ვალაგებთ ნომრის მიხედვით: 1, 2, 3...
        this.seats.set([...list].sort((a, b) => Number(a.number) - Number(b.number)));
        this.loading.set(false);
        this.step.set(3);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.show(err.error?.detail ?? 'Could not load seats.', 'error');
      },
    });
  }

  // ===== ნაბიჯი 3: ადგილები =====
  toggleSeat(seat: Seat) {
    if (!seat.isAvailable) return;

    const current = this.selectedSeats();
    if (this.isSelected(seat)) {
      this.selectedSeats.set(current.filter((s) => s.id !== seat.id));
    } else {
      this.selectedSeats.set([...current, seat]);
    }
  }

  isSelected(seat: Seat) {
    return this.selectedSeats().some((s) => s.id === seat.id);
  }

  seatNumbers() {
    return this.selectedSeats()
      .map((s) => s.number)
      .join(', ');
  }

  // ===== ნაბიჯი 4: დადასტურება =====
  confirmBooking() {
    const schedule = this.schedule();
    if (!schedule) return;

    const seatIds = this.selectedSeats().map((s) => s.id);
    this.loading.set(true);

    this.booking.createBooking(schedule.id, seatIds, this.travelDate()).subscribe({
      next: () => {
        this.loading.set(false);
        this.toast.show('Booking created successfully!', 'success');
        this.router.navigate(['/profile/my-bookings']);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.show(err.error?.detail ?? 'Booking failed.', 'error');
      },
    });
  }

  // ===== დამხმარე =====
  goBack() {
    this.step.set(this.step() - 1);
  }

  formatTime(time: string) {
    return time.slice(0, 5);
  }
}
