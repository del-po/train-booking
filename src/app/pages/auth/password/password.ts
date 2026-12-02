import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { Toast } from '../../../core/services/toast';

@Component({
  imports: [RouterModule, ReactiveFormsModule],
  selector: 'app-password',
  styleUrl: './password.css',
  templateUrl: './password.html',
})
export class Password {
  private auth = inject(Auth);
  private toast = inject(Toast);

  // ერთი ველი: ელ. ფოსტა
  email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  sendResetLink() {
    // ელ. ფოსტა არასწორია: ვაჩვენებთ შეცდომას და არაფერს ვაგზავნით
    if (this.email.invalid) {
      this.email.markAsTouched();
      return;
    }

    this.auth.forgotPassword(this.email.value).subscribe({
      next: (response) => {
        this.toast.show(response.data, 'success');
      },
      error: (err) => {
        this.toast.show(err.error?.detail ?? 'Could not send reset link.', 'error');
      },
    });
  }
}
