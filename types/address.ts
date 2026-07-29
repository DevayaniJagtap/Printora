export type AddressType = 'Home' | 'Office' | 'Other';

export interface Address {
  addressId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  addressType: AddressType;
  isDefault: boolean;
  createdAt: string;
}

export type AddressInput = Omit<Address, 'addressId' | 'createdAt' | 'isDefault'>;
