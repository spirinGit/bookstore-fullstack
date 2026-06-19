import { api } from './api';
import type { Transaction, PaymentFormData } from '../types';

export const walletService = {
  // Отримати баланс
  async getBalance(): Promise<{ balance: number }> {
    const response = await api.get<{ balance: number }>('/wallet/balance');
    return response.data;
  },

  // Отримати історію транзакцій
  async getTransactions(): Promise<Transaction[]> {
    const response = await api.get<Transaction[]>('/wallet/transactions');
    return response.data;
  },

  // Поповнити баланс
  async topupBalance(amount: number, paymentData: PaymentFormData): Promise<{ success: boolean; message: string; newBalance: number }> {
    const response = await api.post('/wallet/topup', {
      amount,
      ...paymentData
    });
    return response.data;
  },

  // Оплатити різницю
  async payDifference(amount: number, paymentData: PaymentFormData, bookId: string, purchaseType: 'rent' | 'buy'): Promise<{ success: boolean; message: string; paidAmount: number }> {
    const response = await api.post('/wallet/pay-difference', {
      amount,
      ...paymentData,
      bookId,
      purchaseType
    });
    return response.data;
  },
};
