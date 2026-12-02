import { Service, signal } from '@angular/core';
import { ToastData, ToastType } from '../models/toast-interface';

@Service()
export class Toast {
  // მიმდინარე ტოსტი. null ნიშნავს, რომ ეკრანზე არაფერი ჩანს
  current = signal<ToastData | null>(null);

  private timer: ReturnType<typeof setTimeout> | undefined;

  // აჩვენებს ტოსტს და 4 წამში თავად მალავს
  show(message: string, type: ToastType = 'success') {
    clearTimeout(this.timer);
    this.current.set({ message, type });
    this.timer = setTimeout(() => this.hide(), 4000);
  }

  hide() {
    clearTimeout(this.timer);
    this.current.set(null);
  }
}
