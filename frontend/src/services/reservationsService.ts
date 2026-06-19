import { api } from './api';
import type { UserBook } from '../types';

export const userBooksService = {
  // Купити книгу
  async buyBook(bookId: string, useBalance = false, balanceUsed = 0): Promise<{ message: string; purchase: UserBook }> {
    const response = await api.post('/user-books/buy', { bookId, useBalance, balanceUsed });
    return response.data;
  },

  // Орендувати книгу
  async rentBook(bookId: string, useBalance = false, balanceUsed = 0): Promise<{ message: string; rental: UserBook }> {
    const response = await api.post('/user-books/rent', { bookId, useBalance, balanceUsed });
    return response.data;
  },

  // Отримати мою бібліотеку
  async getMyLibrary(): Promise<{ books: UserBook[] }> {
    const response = await api.get('/user-books/my-library');
    return response.data;
  },

  // Перевірити доступ до книги
  async checkBookAccess(bookId: string): Promise<{ hasAccess: boolean; access: UserBook | null }> {
    const response = await api.get(`/user-books/access/${bookId}`);
    return response.data;
  },
};
