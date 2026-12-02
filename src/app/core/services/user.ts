import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { tap } from 'rxjs';
import {
  ChangePasswordRequest,
  UpdateUserBody,
  User,
  UserResponse,
} from '../models/user-interface';

@Service()
export class UserService {
  private http = inject(HttpClient);
  private readonly API = 'https://trainsapi.stepacademy.ge/api/users';

  // მიმდინარე მომხმარებელი: გაზიარებულია საიდბარსა და My Profile-ს შორის
  me = signal<User | null>(null);

  // ჩატვირთვა და me სიგნალში შენახვა
  loadMe() {
    return this.http
      .get<UserResponse>(`${this.API}/me`)
      .pipe(tap((response) => this.me.set(response.data)));
  }

  updateUser(body: UpdateUserBody) {
    return this.http.put(this.API, body);
  }

  changePassword(currentPassword: string, newPassword: string) {
    const body: ChangePasswordRequest = { currentPassword, newPassword };
    return this.http.put(`${this.API}/change-password`, body);
  }

  deleteProfile() {
    return this.http.delete(`${this.API}/delete-profile`);
  }
}
