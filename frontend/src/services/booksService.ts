import { api } from './api';
import type { Book, BooksResponse, BookFilters } from '../types';

export const booksService = {
  // Отримати всі книги з фільтрами, пагінацією та сортуванням
  async getAllBooks(filters?: BookFilters): Promise<BooksResponse> {
    const params = new URLSearchParams();
    
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.search) params.append('search', filters.search);
    if (filters?.sortBy) params.append('sortBy', filters.sortBy);
    if (filters?.sortOrder) params.append('sortOrder', filters.sortOrder);
    
    const response = await api.get<BooksResponse>(`/books?${params.toString()}`);
    return response.data;
  },

  // Отримати книгу по ID
  async getBookById(id: string): Promise<Book> {
    const response = await api.get<Book>(`/books/${id}`);
    return response.data;
  },

  // Створити нову книгу (тільки admin)
  async createBook(book: Partial<Book>): Promise<Book> {
    const response = await api.post<Book>('/books', book);
    return response.data;
  },

  // Оновити книгу (тільки admin)
  async updateBook(id: string, book: Partial<Book>): Promise<Book> {
    const response = await api.put<Book>(`/books/${id}`, book);
    return response.data;
  },

  // Видалити книгу (тільки admin)
  async deleteBook(id: string): Promise<void> {
    await api.delete(`/books/${id}`);
  },
};
