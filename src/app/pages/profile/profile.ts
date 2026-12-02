import { Component, computed, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Header } from '../../components/header/header';
import { Auth } from '../../core/services/auth';
import { Toast } from '../../core/services/toast';
import { UserService } from '../../core/services/user';

@Component({
  imports: [Header, RouterModule],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  private auth = inject(Auth);
  private toast = inject(Toast);
  private router = inject(Router);
  userService = inject(UserService);

  // სახელის ინიციალები ავატარისთვის: "Gocha" -> "GO"
  initials = computed(() => {
    const user = this.userService.me();
    return user ? user.firstName.slice(0, 2).toUpperCase() : '';
  });

  ngOnInit() {
    // პროფილის გვერდი მხოლოდ შესულ მომხმარებელს ეკუთვნის
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/auth/login']);
      return;
    }

    this.userService.loadMe().subscribe({
      error: () => this.toast.show('Could not load your profile.', 'error'),
    });
  }

  signOut() {
    this.auth.logout();
    this.userService.me.set(null);
    this.toast.show('You have been signed out.', 'success');
    this.router.navigate(['/']);
  }
}
