export type PaymentStatus =
  | "PENDING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED"
  | "REFUNDED";

export interface Payment {
  paymentId: string;
  bookingId: string;
  amount: number;
  status: PaymentStatus;
  createdAt: string;
}

export interface PaymentInitialization {
  payment: Payment;
  authorizationUrl: string;
  reference: string;
}
