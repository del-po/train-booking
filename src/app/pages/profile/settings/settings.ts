import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { UserService } from '../../../core/services/user';
import { Auth } from '../../../core/services/auth';
import { Toast } from '../../../core/services/toast';

// ამოწმებს, ემთხვევა თუ არა ახალი პაროლი და მისი დადასტურება
function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const newPassword = group.get('newPassword')?.value;
  const confirmPassword = group.get('confirmPassword')?.value;
  return newPassword === confirmPassword ? null : { passwordsMismatch: true };
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-settings',
  styleUrl: './settings.css',
  templateUrl: './settings.html',
})
export class Settings {
  private userService = inject(UserService);
  private auth = inject(Auth);
  private toast = inject(Toast);
  private router = inject(Router);

  saving = signal(false);

  // "დარწმუნებული ხართ?" ბლოკი ჩანს თუ არა
  confirmingDelete = signal(false);

  // პაროლის შეცვლის ფორმა (ახალ პაროლს აქვს იგივე წესები, რაც რეგისტრაციისას)
  passwordForm = new FormGroup(
    {
      currentPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      newPassword: new FormControl('', {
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
    },
    { validators: passwordsMatch },
  );

  updatePassword() {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    const { currentPassword, newPassword } = this.passwordForm.getRawValue();
    this.saving.set(true);

    this.userService.changePassword(currentPassword, newPassword).subscribe({
      next: () => {
        this.saving.set(false);
        this.passwordForm.reset();
        this.toast.show('Password changed successfully!', 'success');
      },
      error: (err) => {
        this.saving.set(false);
        this.toast.show(err.error?.detail ?? 'Could not update password.', 'error');
      },
    });
  }

  deleteAccount() {
    this.userService.deleteProfile().subscribe({
      next: () => {
        this.auth.logout();
        this.userService.me.set(null);
        this.toast.show('Account deleted successfully.', 'success');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.confirmingDelete.set(false);
        this.toast.show(err.error?.detail ?? 'Could not delete account.', 'error');
      },
    });
  }

  showError(field: 'currentPassword' | 'newPassword' | 'confirmPassword') {
    const control = this.passwordForm.controls[field];
    return control.invalid && control.touched;
  }

  // პაროლები არ ემთხვევა (ვაჩვენებთ მხოლოდ მას შემდეგ, რაც დადასტურების ველს შეეხო)
  showMismatch() {
    const confirm = this.passwordForm.controls.confirmPassword;
    return (
      this.passwordForm.hasError('passwordsMismatch') &&
      !!confirm.value &&
      (confirm.touched || confirm.dirty)
    );
  }
}
