import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [RouterModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private auth = inject(Auth);

  menuOpen = false;

  // HTML კითხულობს isLoggedIn-ს, ის კი პასუხს Auth სერვისიდან იღებს
  get isLoggedIn() {
    return this.auth.isLoggedIn();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}
