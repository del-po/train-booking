import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import {
  AuthTokensResponse,
  LoginRequest,
  MessageResponse,
  RegisterRequest,
  ResetPasswordRequest,
  VerifyEmailRequest,
} from '../models/auth-interface';

@Service()
export class Auth {
  private http = inject(HttpClient);
  private readonly API_BASE_URL = 'https://trainsapi.stepacademy.ge/api/auth';

  // შესულია თუ არა მომხმარებელი (ტოკენი არსებობს localStorage-ში)
  isLoggedIn = signal(!!localStorage.getItem('accessToken'));

  registerAccount(name: string, surname: string, email: string, password: string) {
    const body: RegisterRequest = {
      firstName: name,
      lastName: surname,
      email: email,
      password: password,
    };
    return this.http.post<MessageResponse>(`${this.API_BASE_URL}/register`, body);
  }

  // ელ. ფოსტის დადასტურება კოდით (PUT, email და code იგზავნება body-ში)
  // პასუხში მოდის ტოკენები, ამიტომ ხელახლა შესვლა საჭირო აღარ არის
  verifyEmail(email: string, code: string) {
    const body: VerifyEmailRequest = { email, code };
    return this.http.put<AuthTokensResponse>(`${this.API_BASE_URL}/verify-email`, body);
  }

  // კოდის ხელახლა გაგზავნა (email იგზავნება URL-ში)
  resendCode(email: string) {
    return this.http.post(
      `${this.API_BASE_URL}/resend-email-verification/${encodeURIComponent(email)}`,
      {},
    );
  }

  // ლოგინი
  login(email: string, password: string) {
    const body: LoginRequest = { email, password };
    return this.http.post<AuthTokensResponse>(`${this.API_BASE_URL}/login`, body);
  }

  // ტოკენების შენახვა და მომხმარებლის "შესულად" მონიშვნა
  saveTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    this.isLoggedIn.set(true);
  }

  // გასვლა: ტოკენების წაშლა და მომხმარებლის "გასულად" მონიშვნა
  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    this.isLoggedIn.set(false);
  }

  // პაროლის აღდგენა
  forgotPassword(email: string) {
    return this.http.post<MessageResponse>(
      `${this.API_BASE_URL}/forget-password/${encodeURIComponent(email)}`,
      {},
    );
  }

  // ახალი პაროლის დაყენება (token მოდის ელ. ფოსტის ლინკიდან)
  resetPassword(token: string, password: string) {
    const body: ResetPasswordRequest = { token, password };
    return this.http.put(`${this.API_BASE_URL}/reset-password`, body);
  }
}
