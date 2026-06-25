import { Injectable, signal } from '@angular/core';
import { ToastState, ToastVariant } from '../models/toast.model';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly initialState: ToastState = {
    visible: false,
    message: '',
    variant: 'success',
  };

  readonly toast = signal<ToastState>(this.initialState);

  show(message: string, variant: ToastVariant = 'success'): void {
    this.toast.set({
      visible: true,
      message,
      variant,
    });

    setTimeout(() => {
      this.hide();
    }, 3000);
  }

  hide(): void {
    this.toast.set(this.initialState);
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  info(message: string): void {
    this.show(message, 'info');
  }
}
