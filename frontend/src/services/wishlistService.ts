import { api } from './api';
import type { WishlistItem } from '../types';

export const wishlistService = {
  // Отримати мій wishlist
  async getMyWishlist(): Promise<WishlistItem[]> {
    const response = await api.get<WishlistItem[]>('/wishlist');
    return response.data;
  },

  // Додати книгу в wishlist
  async addToWishlist(bookId: string): Promise<{ message: string }> {
    const response = await api.post(`/wishlist/${bookId}`);
    return response.data;
  },

  // Видалити книгу з wishlist
  async removeFromWishlist(bookId: string): Promise<{ message: string }> {
    const response = await api.delete(`/wishlist/${bookId}`);
    return response.data;
  },

  // Перевірити чи книга в wishlist
  async checkInWishlist(bookId: string): Promise<{ inWishlist: boolean }> {
    const response = await api.get<{ inWishlist: boolean }>(`/wishlist/${bookId}/check`);
    return response.data;
  },
};
