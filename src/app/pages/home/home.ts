import { Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [Header, Footer, RouterModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private router = inject(Router);
  auth = inject(Auth);

  homeSearch(from: string, to: string) {
    this.router.navigate(['/trains'], {
      queryParams: { origin: from, destination: to },
    });
  }
}
