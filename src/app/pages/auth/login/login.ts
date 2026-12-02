import { Component, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { Toast } from '../../../core/services/toast';

@Component({
  imports: [RouterModule, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  auth = inject(Auth);
  private toast = inject(Toast);
  private router = inject(Router);

  // true, სანამ ბექენდის პასუხს ველოდებით
  loading = signal(false);

  // შენახული ელ. ფოსტა (თუ წინა ჯერზე "Remember me" მონიშნული იყო)
  private savedEmail = localStorage.getItem('rememberedEmail') ?? '';

  loginForm = new FormGroup({
    email: new FormControl(this.savedEmail, {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    remember: new FormControl(!!this.savedEmail, { nonNullable: true }),
  });

  signIn() {
    // ფორმა არასწორია: ვაჩვენებთ შეცდომებს და არაფერს ვაგზავნით
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    // ფორმიდან ვიღებთ მომხმარებლის შეყვანილ მნიშვნელობებს
    const { email, password, remember } = this.loginForm.getRawValue();

    this.loading.set(true);

    this.auth.login(email, password).subscribe({
      next: (response) => {
        this.loading.set(false);

        // ელ. ფოსტა დადასტურებული არ არის: ტოკენებს არ ვინახავთ
        if (response.data.accessToken === 'Verification') {
          this.toast.show('Please verify your email first.', 'error');
          this.router.navigate(['/auth/verification', email]);
          return;
        }

        this.auth.saveTokens(response.data.accessToken, response.data.refreshToken);
        // "Remember me": ელ. ფოსტას ვინახავთ ან ვშლით
        if (remember) {
          localStorage.setItem('rememberedEmail', email);
        } else {
          localStorage.removeItem('rememberedEmail');
        }
        this.toast.show('Login successful!', 'success');
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.show(err.error?.detail ?? 'Login failed.', 'error');
      },
    });
  }

  // ამოწმებს, უნდა გამოჩნდეს თუ არა ველის შეცდომა
  showError(field: 'email' | 'password') {
    const control = this.loginForm.controls[field];
    return control.invalid && control.touched;
  }
}
