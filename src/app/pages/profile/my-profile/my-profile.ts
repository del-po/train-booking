import { Component, effect, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../core/services/user';
import { Toast } from '../../../core/services/toast';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-my-profile',
  styleUrl: './my-profile.css',
  templateUrl: './my-profile.html',
})
export class MyProfile {
  private userService = inject(UserService);
  private toast = inject(Toast);

  saving = signal(false);

  // ფორმა (წესები ემთხვევა ბექენდის წესებს)
  profileForm = new FormGroup({
    pictureUrl: new FormControl('', {
      nonNullable: true,
      validators: [Validators.pattern(/^https?:\/\/.+/)],
    }),
    firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    phoneNumber: new FormControl('', {
      nonNullable: true,
      // 7-დან 15-მდე ციფრი (დასაშვებია + დასაწყისში)
      validators: [Validators.pattern(/^\+?\d{7,15}$/)],
    }),
    address: new FormControl('', { nonNullable: true }),
    dateOfBirth: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    // როცა მომხმარებელი ჩაიტვირთება, ფორმას ვავსებთ მისი მონაცემებით
    effect(() => {
      const user = this.userService.me();
      if (!user) return;

      this.profileForm.setValue({
        pictureUrl: user.details.pictureUrl ?? '',
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.details.phoneNumber ?? '',
        address: user.details.address ?? '',
        // "1990-05-20T00:00:00" -> "1990-05-20" (date ველისთვის)
        dateOfBirth: user.details.dob ? user.details.dob.slice(0, 10) : '',
      });
    });
  }

  save() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const v = this.profileForm.getRawValue();
    this.saving.set(true);

    this.userService
      .updateUser({
        firstName: v.firstName,
        lastName: v.lastName,
        email: v.email,
        // ცარიელ ველებს ვაგზავნით როგორც null
        phoneNumber: v.phoneNumber || null,
        address: v.address || null,
        pictureUrl: v.pictureUrl || null,
        dateOfBirth: v.dateOfBirth || null,
      })
      .subscribe({
        next: () => {
          this.saving.set(false);
          this.toast.show('Profile updated successfully!', 'success');
          // თავიდან ვტვირთავთ, რომ საიდბარიც განახლდეს
          this.userService.loadMe().subscribe();
        },
        error: (err) => {
          this.saving.set(false);
          const errors = err.error?.errors;
          if (errors && Object.keys(errors).length) {
            this.toast.show((Object.values(errors).flat() as string[]).join(' '), 'error');
          } else {
            this.toast.show(err.error?.detail ?? 'Could not update profile.', 'error');
          }
        },
      });
  }

  showError(field: 'pictureUrl' | 'firstName' | 'lastName' | 'email' | 'phoneNumber') {
    const control = this.profileForm.controls[field];
    return control.invalid && control.touched;
  }
}
