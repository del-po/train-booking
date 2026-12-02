import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

// მხოლოდ შესულ მომხმარებელს უშვებს
export const authGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  // თუ არ არის შესული, გადაგვყავს შესვლის გვერდზე
  return router.createUrlTree(['/auth/login']);
};
