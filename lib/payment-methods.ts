import type { IconType } from 'react-icons';
import {
  SiPaypal,
  SiVisa,
  SiMastercard,
  SiAmericanexpress,
  SiStripe,
  SiPayoneer,
  SiRazorpay,
  SiGooglepay,
  SiPhonepe,
  SiPaytm,
} from 'react-icons/si';
import { Landmark } from 'lucide-react';

export interface PaymentMethod {
  name: string;
  Icon: IconType;
  color: string;
}

export const paymentMethods: PaymentMethod[] = [
  { name: 'PayPal', Icon: SiPaypal, color: '#00457C' },
  { name: 'Visa', Icon: SiVisa, color: '#1A1F71' },
  { name: 'Mastercard', Icon: SiMastercard, color: '#EB001B' },
  { name: 'American Express', Icon: SiAmericanexpress, color: '#2E77BC' },
  { name: 'Stripe', Icon: SiStripe, color: '#635BFF' },
  { name: 'Bank / Wire Transfer', Icon: Landmark as unknown as IconType, color: '#D4AF6A' },
  { name: 'Payoneer', Icon: SiPayoneer, color: '#FF4800' },
  { name: 'Razorpay', Icon: SiRazorpay, color: '#0C2451' },
  { name: 'Google Pay', Icon: SiGooglepay, color: '#4285F4' },
  { name: 'PhonePe', Icon: SiPhonepe, color: '#5F259F' },
  { name: 'Paytm', Icon: SiPaytm, color: '#00BAF2' },
];
