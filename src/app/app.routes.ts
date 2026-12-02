import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Trains } from './pages/trains/trains-page';
import { MyBookings } from './pages/profile/my-bookings/my-bookings';
import { Settings } from './pages/profile/settings/settings';
import { MyProfile } from './pages/profile/my-profile/my-profile';
import { Profile } from './pages/profile/profile';
import { Auth } from './pages/auth/auth';
import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';
import { Password } from './pages/auth/password/password';
import { Verification } from './pages/auth/verification/verification';
import { ResetPassword } from './pages/auth/reset-password/reset-password';
import { TrainDetails } from './pages/train-details/train-details';
import { Book } from './pages/book/book';
import { BookingDetail } from './pages/profile/booking-detail/booking-detail';
import { authGuard } from './core/guards/auth-guard';
import { guestGuard } from './core/guards/guest-guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'trains',
    component: Trains,
  },
  {
    path: 'trains/:id',
    component: TrainDetails,
  },

  { path: 'book', component: Book, canActivate: [authGuard] },
  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'my-profile', pathMatch: 'full' },
      { path: 'my-profile', component: MyProfile },
      { path: 'my-bookings', component: MyBookings },
      { path: 'settings', component: Settings },
      { path: 'my-bookings/:id', component: BookingDetail },
    ],
  },
  {
    path: 'auth',
    component: Auth,
    canActivate: [guestGuard],
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'register', component: Register },
      { path: 'verification/:email', component: Verification },
      { path: 'forgot-password', component: Password },
      { path: 'reset-password', component: ResetPassword },
    ],
  },
  {
    path: '**',
    redirectTo: '/',
  },
];
