import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastMessage } from './components/toast-message/toast-message';

@Component({
  imports: [RouterOutlet, ToastMessage],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('train-booking');
}
