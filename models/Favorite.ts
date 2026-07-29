import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import { favouriteItemSchema } from './schemas';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';

export interface FavoriteDocument extends Document {
  userId: Types.ObjectId;
  items: FavouriteItem[];
}

const favoriteSchema = new Schema<FavoriteDocument>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: { type: [favouriteItemSchema], default: [] },
});

export const Favorite: Model<FavoriteDocument> =
  mongoose.models.Favorite ?? mongoose.model<FavoriteDocument>('Favorite', favoriteSchema);
