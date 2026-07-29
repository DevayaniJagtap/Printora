export type PaymentMethodType = 'upi' | 'credit-card' | 'debit-card' | 'net-banking' | 'cod';

export interface PaymentInfo {
  method: PaymentMethodType;
  /** credit-card / debit-card only */
  cardHolder?: string;
  /** stored masked — e.g. "**** **** **** 1234" */
  cardNumberMasked?: string;
  expiry?: string;
  /** upi only */
  upiId?: string;
  /** net-banking only */
  bankName?: string;
  updatedAt: string;
}

export interface PaymentInput {
  method: PaymentMethodType;
  cardHolder?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
  upiId?: string;
  bankName?: string;
}
