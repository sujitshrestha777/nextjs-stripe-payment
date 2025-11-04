export interface BookingData {
  id: string;
  service: string;
  date: string;
  time: string;
  customerName: string;
  customerEmail: string;
  price: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  paymentIntentId?: string;
}

export interface PaymentIntentData {
  amount: number;
  currency: string;
  bookingId: string;
  customerEmail: string;
  metadata?: Record<string, string>;
}