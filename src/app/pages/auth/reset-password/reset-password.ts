import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { Toast } from '../../../core/services/toast';

@Component({
  imports: [RouterModule, ReactiveFormsModule],
  selector: 'app-reset-password',
  styleUrl: './reset-password.css',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  private auth = inject(Auth);
  private toast = inject(Toast);
  private router = inject(Router);

  // ტოკენი მოდის URL-დან: /auth/reset-password?token=...
  token = inject(ActivatedRoute).snapshot.queryParamMap.get('token') ?? '';

  // თვალის ღილაკები: true = პაროლი ჩანს, false = დამალულია
  showPassword = signal(false);
  showConfirm = signal(false);

  loading = signal(false);

  // ფორმა: ახალი პაროლი (იგივე წესები, რაც რეგისტრაციისას) და მისი დადასტურება
  resetForm = new FormGroup({
    password: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/),
      ],
    }),
    confirmPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  resetPassword() {
    // ფორმა არასწორია: ვაჩვენებთ შეცდომებს და არაფერს ვაგზავნით
    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }

    const { password, confirmPassword } = this.resetForm.getRawValue();

    // ორი პაროლი ერთნაირი უნდა იყოს
    if (password !== confirmPassword) {
      this.toast.show('Passwords do not match.', 'error');
      return;
    }

    this.loading.set(true);

    this.auth.resetPassword(this.token, password).subscribe({
      next: () => {
        this.loading.set(false);
        this.toast.show('Password reset successfully! You can now sign in.', 'success');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.show(err.error?.detail ?? 'Could not reset password.', 'error');
      },
    });
  }

  // ამოწმებს, უნდა გამოჩნდეს თუ არა ველის შეცდომა
  showError(field: 'password' | 'confirmPassword') {
    const control = this.resetForm.controls[field];
    return control.invalid && control.touched;
  }
}
