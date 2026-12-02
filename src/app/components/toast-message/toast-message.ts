import { Component, inject } from '@angular/core';
import { Toast } from '../../core/services/toast';

@Component({
  selector: 'app-toast-message',
  styleUrl: './toast-message.css',
  templateUrl: './toast-message.html',
})
export class ToastMessage {
  toast = inject(Toast);
}
