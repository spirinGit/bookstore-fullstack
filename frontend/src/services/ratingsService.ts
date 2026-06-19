import { api } from './api';
import type { RatingResponse } from '../types';

export const ratingsService = {
  // Поставити рейтинг
  async rateBook(bookId: string, rating: number): Promise<{ message: string; rating: number; avgRating: number }> {
    const response = await api.post(`/ratings/${bookId}`, { rating });
    return response.data;
  },

  // Отримати мій рейтинг для книги
  async getMyRating(bookId: string): Promise<RatingResponse> {
    const response = await api.get<RatingResponse>(`/ratings/${bookId}/my`);
    return response.data;
  },
};
