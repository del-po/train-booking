import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Booking } from '../../core/services/booking';
import { Schedule, TrainDetails as Train } from '../../core/models/booking-interface';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [RouterModule, Header, Footer],
  selector: 'app-train-details',
  styleUrl: './train-details.css',
  templateUrl: './train-details.html',
})
export class TrainDetails implements OnInit {
  private booking = inject(Booking);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  train = signal<Train | null>(null);
  loading = signal(true);
  auth = inject(Auth);

  // რომელი ჩანართია ღია: განრიგები თუ ვაგონები
  activeTab = signal<'schedules' | 'coaches'>('schedules');

  ngOnInit() {
    // მატარებლის id მოდის URL-დან: /trains/:id
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.booking.getTrain(id).subscribe({
      next: (response) => {
        this.train.set(response.data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  // "Book" ღილაკი: გადავდივართ დაჯავშნის გვერდზე
  book(schedule: Schedule) {
    this.router.navigate(['/book'], {
      queryParams: { scheduleId: schedule.id, trainId: schedule.trainId },
    });
  }

  formatTime(time: string) {
    return time.slice(0, 5);
  }

  // ვაგონის კლასის ფერი (ბეჯისთვის)
  classColor(coachClass: string) {
    if (coachClass === 'Business') return 'badge-business';
    if (coachClass === 'Second') return 'badge-second';
    return 'badge-other';
  }
}
