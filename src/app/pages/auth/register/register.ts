import { Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { Toast } from '../../../core/services/toast';

@Component({
  imports: [RouterModule, ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  auth = inject(Auth);
  private toast = inject(Toast);
  private router = inject(Router);

  loading = signal(false);

  // ფორმის აღწერა: ველები და მათი წესები (ემთხვევა ბექენდის წესებს)
  registerForm = new FormGroup({
    firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(8),
        // მინიმუმ ერთი დიდი ასო, ერთი ციფრი და ერთი სპეციალური სიმბოლო
        Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/),
      ],
    }),
  });

  sendRegisterDetails() {
    // თუ ფორმა არასწორია, ვაჩვენებთ შეცდომებს და მოთხოვნას არ ვაგზავნით
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    const { firstName, lastName, email, password } = this.registerForm.getRawValue();

    this.auth.registerAccount(firstName, lastName, email, password).subscribe({
      next: () => {
        this.loading.set(false);
        this.toast.show(
          'Registration successful! Please check your email to verify your account.',
          'success',
        );
        this.router.navigate(['/auth/verification', email]);
      },
      error: (err) => {
        this.loading.set(false);
        const errors = err.error?.errors;

        // ბექენდის შეცდომები ერთ ტექსტად
        if (errors && Object.keys(errors).length) {
          this.toast.show((Object.values(errors).flat() as string[]).join(' '), 'error');
        } else {
          this.toast.show(err.error?.detail ?? 'Registration failed.', 'error');
        }
      },
    });
  }

  // ამოწმებს, უნდა გამოჩნდეს თუ არა ველის შეცდომა
  showError(field: 'firstName' | 'lastName' | 'email' | 'password') {
    const control = this.registerForm.controls[field];
    return control.invalid && control.touched;
  }
}
