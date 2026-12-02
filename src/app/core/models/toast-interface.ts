// ტოსტის ტიპი: მწვანე (success) ან წითელი (error)
export type ToastType = 'success' | 'error';

export interface ToastData {
  message: string;
  type: ToastType;
}
