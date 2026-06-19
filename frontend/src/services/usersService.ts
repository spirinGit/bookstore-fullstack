import { api } from './api';

export interface AdminUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  gender: string;
  age: number;
  role: 'user' | 'admin';
  balance: number;
  created_at: string;
}

export interface UserBook {
  user_book_id: string;
  purchase_type: 'buy' | 'rent';
  price: number;
  expires_at: string | null;
  purchased_at: string;
  id: string;
  title: string;
  author: string;
  description: string;
  pages: number;
  year: number;
  avg_rating: number | null;
  rent_price: number;
  buy_price: number;
  cover_image: string;
}

export const usersService = {
  // Отримати список всіх користувачів
  async getAllUsers(): Promise<AdminUser[]> {
    const response = await api.get<AdminUser[]>('/users');
    return response.data;
  },

  // Отримати деталі користувача
  async getUserById(userId: string): Promise<AdminUser> {
    const response = await api.get<AdminUser>(`/users/${userId}`);
    return response.data;
  },

  // Отримати бібліотеку користувача
  async getUserLibrary(userId: string): Promise<UserBook[]> {
    const response = await api.get<UserBook[]>(`/users/${userId}/library`);
    return response.data;
  },

  // Оновити користувача
  async updateUser(userId: string, data: Partial<AdminUser> & { password?: string }): Promise<AdminUser> {
    const response = await api.put<AdminUser>(`/users/${userId}`, data);
    return response.data;
  },

  // Видалити користувача
  async deleteUser(userId: string): Promise<void> {
    await api.delete(`/users/${userId}`);
  },

  // Додати книгу користувачу
  async addBookToUser(userId: string, bookId: string, purchaseType: 'buy' | 'rent', price?: number): Promise<void> {
    await api.post(`/users/${userId}/books`, { bookId, purchaseType, price });
  },

  // Видалити книгу з бібліотеки користувача
  async removeBookFromUser(userId: string, bookId: string): Promise<void> {
    await api.delete(`/users/${userId}/books/${bookId}`);
  },
};
