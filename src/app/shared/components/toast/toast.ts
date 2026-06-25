import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ToastService } from '../../service/toast.service';

@Component({
  selector: 'app-toast',
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
})
export class Toast {
  private readonly toastService = inject(ToastService);

  readonly toast = this.toastService.toast;

  readonly toastClass = computed(() => {
    const variant = this.toast().variant;

    if (variant === 'error') {
      return 'border-red-200 bg-red-50 text-red-700';
    }

    if (variant === 'info') {
      return 'border-blue-200 bg-blue-50 text-blue-700';
    }

    return 'border-green-200 bg-green-50 text-green-700';
  });

  readonly icon = computed(() => {
    const variant = this.toast().variant;

    if (variant === 'error') {
      return '×';
    }

    if (variant === 'info') {
      return 'i';
    }

    return '✓';
  });
}
