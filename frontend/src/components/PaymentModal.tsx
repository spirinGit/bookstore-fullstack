import { useState } from 'react';
import type { PaymentFormData } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (paymentData: PaymentFormData) => Promise<void>;
  amount: number;
  title: string;
  description?: string;
}

export default function PaymentModal({ isOpen, onClose, onSubmit, amount, title, description }: PaymentModalProps) {
  const [formData, setFormData] = useState<PaymentFormData>({
    cardNumber: '',
    cvv: '',
    expiry: '',
    cardholderName: '',
  });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : cleaned;
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }
    return cleaned;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '');
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setFormData({ ...formData, cardNumber: value });
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setFormData({ ...formData, expiry: value });
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 3 && /^\d*$/.test(value)) {
      setFormData({ ...formData, cvv: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Валідація
    if (formData.cardNumber.length !== 16) {
      setError('Невалідний номер картки');
      return;
    }
    if (formData.expiry.length !== 4) {
      setError('Невалідна дата закінчення');
      return;
    }
    if (formData.cvv.length !== 3) {
      setError('Невалідний CVV');
      return;
    }
    if (!formData.cardholderName.trim()) {
      setError('Введіть ім\'я власника картки');
      return;
    }

    setProcessing(true);

    try {
      await onSubmit(formData);
      // Успіх - закриваємо модалку
      setFormData({
        cardNumber: '',
        cvv: '',
        expiry: '',
        cardholderName: '',
      });
      onClose();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Помилка оплати');
    } finally {
      setProcessing(false);
    }
  };

  const getCardType = () => {
    const firstDigit = formData.cardNumber[0];
    if (firstDigit === '4') return 'Visa';
    if (firstDigit === '5') return 'Mastercard';
    return '';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Overlay */}
        <div
          className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {description && (
            <p className="text-gray-600 mb-4">{description}</p>
          )}

          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 mb-6 text-white">
            <div className="flex justify-between items-start mb-8">
              <div className="text-sm opacity-90">Сума оплати</div>
              <div className="text-sm font-medium">{getCardType()}</div>
            </div>
            <div className="text-3xl font-bold mb-6 tracking-wider">
              ${Number(amount).toFixed(2)}
            </div>
            <div className="text-sm opacity-90">
              {formData.cardholderName || 'ІМ\'Я ВЛАСНИКА'}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Номер картки */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Номер картки
              </label>
              <input
                type="text"
                value={formatCardNumber(formData.cardNumber)}
                onChange={handleCardNumberChange}
                placeholder="4242 4242 4242 4242"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                disabled={processing}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Дата закінчення */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Дата (MM/YY)
                </label>
                <input
                  type="text"
                  value={formatExpiry(formData.expiry)}
                  onChange={handleExpiryChange}
                  placeholder="12/25"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  disabled={processing}
                />
              </div>

              {/* CVV */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  value={formData.cvv}
                  onChange={handleCvvChange}
                  placeholder="123"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  disabled={processing}
                />
              </div>
            </div>

            {/* Ім'я власника */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ім'я власника картки
              </label>
              <input
                type="text"
                value={formData.cardholderName}
                onChange={(e) => setFormData({ ...formData, cardholderName: e.target.value.toUpperCase() })}
                placeholder="TARAS SHEVCHENKO"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent uppercase"
                disabled={processing}
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Тестові картки */}
            <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-600">
              <div className="font-medium mb-1">Тестові картки:</div>
              <div>✅ 4242 4242 4242 4242 - успішна</div>
              <div>❌ 4000 0000 0000 0002 - відхилена</div>
            </div>

            {/* Кнопки */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                disabled={processing}
              >
                Скасувати
              </button>
              <button
                type="submit"
                disabled={processing}
                className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span className="ml-2">Обробка...</span>
                  </div>
                ) : (
                  `Оплатити $${Number(amount).toFixed(2)}`
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
