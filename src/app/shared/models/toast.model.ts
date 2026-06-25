export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastState {
  visible: boolean;
  message: string;
  variant: ToastVariant;
}