'use server';

import { dbConnect } from '@/lib/mongodb';
import { Address as AddressModel } from '@/models/Address';
import { withAuth, type AuthGuarded } from '@/lib/session';
import { isValidMobileNumber, MOBILE_NUMBER_ERROR } from '@/lib/validators';
import { isValidPincode } from '@/lib/address';
import type { Address, AddressInput } from '@/types/address';
import type { Result } from '@/types/result';

function generateAddressId(): string {
  return `ADDR${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
}

function toPlain(doc: unknown): Address {
  return JSON.parse(JSON.stringify(doc));
}

/** Server-side mirror of AddressForm's zod schema — never trust client-side validation alone. */
function validateAddressInput(input: AddressInput): string | null {
  if (!input.firstName?.trim() || !input.lastName?.trim()) return 'First and last name are required.';
  if (!isValidMobileNumber(input.phone)) return MOBILE_NUMBER_ERROR;
  if (!isValidPincode(input.pincode)) return 'Pincode must be exactly 6 digits.';
  if (!input.addressLine1?.trim() || !input.city?.trim() || !input.state?.trim() || !input.country?.trim()) {
    return 'Please fill in all required address fields.';
  }
  return null;
}

export async function getAddresses(): Promise<AuthGuarded<Address[]>> {
  return withAuth(async (userId) => {
    await dbConnect();
    const docs = await AddressModel.find({ userId }).sort({ createdAt: 1 });
    return docs.map(toPlain);
  });
}

export async function getDefaultAddress(): Promise<AuthGuarded<Address | undefined>> {
  const result = await getAddresses();
  if (!result.ok) return result;
  return { ok: true, data: result.data.find((a) => a.isDefault) ?? result.data[0] };
}

export async function addAddress(input: AddressInput): Promise<AuthGuarded<Result<Address>>> {
  return withAuth(async (userId): Promise<Result<Address>> => {
    const validationError = validateAddressInput(input);
    if (validationError) return { success: false, error: validationError };

    await dbConnect();
    const existingCount = await AddressModel.countDocuments({ userId });
    const doc = await AddressModel.create({
      ...input,
      userId,
      addressId: generateAddressId(),
      isDefault: existingCount === 0, // first saved address becomes the default
      createdAt: new Date().toISOString(),
    });
    return { success: true, data: toPlain(doc) };
  });
}

export async function updateAddress(addressId: string, input: AddressInput): Promise<AuthGuarded<Result<Address>>> {
  return withAuth(async (userId): Promise<Result<Address>> => {
    const validationError = validateAddressInput(input);
    if (validationError) return { success: false, error: validationError };

    await dbConnect();
    const doc = await AddressModel.findOneAndUpdate({ addressId, userId }, { $set: input }, { returnDocument: 'after' });
    if (!doc) return { success: false, error: 'Address not found.' };
    return { success: true, data: toPlain(doc) };
  });
}

export async function deleteAddress(addressId: string): Promise<AuthGuarded<void>> {
  return withAuth(async (userId) => {
    await dbConnect();
    const deleted = await AddressModel.findOneAndDelete({ addressId, userId });
    if (!deleted) return;

    // If the deleted address was the default, promote another one.
    if (deleted.isDefault) {
      const next = await AddressModel.findOne({ userId }).sort({ createdAt: 1 });
      if (next) {
        next.isDefault = true;
        await next.save();
      }
    }
  });
}

export async function setDefaultAddress(addressId: string): Promise<AuthGuarded<void>> {
  return withAuth(async (userId) => {
    await dbConnect();
    await AddressModel.updateMany({ userId }, { $set: { isDefault: false } });
    await AddressModel.updateOne({ addressId, userId }, { $set: { isDefault: true } });
  });
}
