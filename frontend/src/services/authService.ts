import { api } from './api';
import type { AuthResponse } from '../types';

export const authService = {
  // Реєстрація
  async register(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', {
      email,
      password,
    });
    return response.data;
  },

  // Логін
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  // Logout (опціонально, якщо є на backend)
  async logout(): Promise<void> {
    await api.post('/auth/logout');
  },

  // Отримати свій профіль
  async getProfile(): Promise<any> {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  // Оновити свій профіль
  async updateProfile(data: {
    email: string;
    first_name: string;
    last_name: string;
    gender?: string;
    age?: number;
    current_password?: string;
    new_password?: string;
  }): Promise<any> {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },
};
