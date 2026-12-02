import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { Toast } from '../../../core/services/toast';

@Component({
  imports: [RouterModule, ReactiveFormsModule],
  selector: 'app-verification',
  styleUrl: './verification.css',
  templateUrl: './verification.html',
})
export class Verification {
  private auth = inject(Auth);
  private toast = inject(Toast);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // ელ. ფოსტა მოდის URL-დან: /auth/verification/:email
  email = this.route.snapshot.paramMap.get('email') ?? '';

  loading = signal(false);

  // ერთი ველი: ზუსტად 6 ციფრი
  code = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/^\d{6}$/)],
  });

  verify() {
    if (this.code.invalid) {
      this.code.markAsTouched();
      return;
    }

    this.loading.set(true);

    this.auth.verifyEmail(this.email, this.code.value).subscribe({
      next: (response) => {
        this.loading.set(false);
        const tokens = response?.data;

        // დადასტურება აბრუნებს ტოკენებს: ვინახავთ და პირდაპირ შეგვყავს საიტზე
        if (tokens?.accessToken) {
          this.auth.saveTokens(tokens.accessToken, tokens.refreshToken);
          this.toast.show('Email verified! Welcome aboard.', 'success');
          this.router.navigate(['/']);
          return;
        }

        // ტოკენი არ მოვიდა: ვაბრუნებთ შესვლის გვერდზე
        this.toast.show('Email verified successfully! Please log in.', 'success');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.show(err.error?.detail ?? 'Verification failed.', 'error');
      },
    });
  }

  resendCode() {
    this.auth.resendCode(this.email).subscribe({
      next: () => this.toast.show('A new code has been sent to your email.', 'success'),
      error: (err) => this.toast.show(err.error?.detail ?? 'Could not resend the code.', 'error'),
    });
  }

  showError() {
    return this.code.invalid && this.code.touched;
  }
}
