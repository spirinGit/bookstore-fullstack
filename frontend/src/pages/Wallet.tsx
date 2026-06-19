import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { walletService } from '../services/walletService';
import PaymentModal from '../components/PaymentModal';
import type { Transaction, PaymentFormData } from '../types';
import { useAuthStore } from '../store/authStore';

export default function Wallet() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [topupAmount, setTopupAmount] = useState(10);
  const [customAmount, setCustomAmount] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    loadWalletData();
  }, [isAuthenticated, navigate]);

  const loadWalletData = async () => {
    try {
      const [balanceData, transactionsData] = await Promise.all([
        walletService.getBalance(),
        walletService.getTransactions(),
      ]);
      setBalance(balanceData.balance);
      setTransactions(transactionsData);
    } catch (error) {
      console.error('Failed to load wallet data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTopupClick = (amount: number) => {
    setTopupAmount(amount);
    setShowTopupModal(true);
  };

  const handleCustomTopup = () => {
    const amount = parseFloat(customAmount);
    if (amount && amount > 0) {
      setTopupAmount(amount);
      setShowTopupModal(true);
      setCustomAmount('');
    }
  };

  const handleTopupSubmit = async (paymentData: PaymentFormData) => {
    try {
      await walletService.topupBalance(topupAmount, paymentData);
      await loadWalletData();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      throw new Error(error.response?.data?.error || 'Помилка поповнення балансу');
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'topup':
        return '💰';
      case 'purchase':
        return '📚';
      case 'rental':
        return '📖';
      case 'partial_payment':
        return '💳';
      default:
        return '📝';
    }
  };

  const getTransactionColor = (amount: number) => {
    return amount > 0 ? 'text-green-600' : 'text-red-600';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('uk-UA', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Мій гаманець</h1>

        {/* Balance Card */}
        <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 rounded-2xl p-8 mb-8 text-white shadow-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm opacity-90 mb-2">Доступний баланс</p>
              <p className="text-5xl font-bold mb-6">${Number(balance).toFixed(2)}</p>
              
              {/* Quick Topup Buttons */}
              <div className="flex gap-2 mb-4">
                {[10, 25, 50, 100].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleTopupClick(amount)}
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg font-medium transition"
                  >
                    +${amount}
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="flex gap-2">
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Інша сума"
                  className="bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 px-4 py-2 rounded-lg w-32 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button
                  onClick={handleCustomTopup}
                  disabled={!customAmount || parseFloat(customAmount) <= 0}
                  className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Поповнити
                </button>
              </div>
            </div>

            <div className="text-right">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Історія транзакцій</h2>
          </div>

          {transactions.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-6xl mb-4">💸</div>
              <p className="text-gray-500 text-lg">Транзакцій ще немає</p>
              <p className="text-gray-400 text-sm mt-2">Поповніть баланс або купіть книгу</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="px-6 py-4 hover:bg-gray-50 transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-3xl">{getTransactionIcon(transaction.type)}</div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{transaction.description}</p>
                        {transaction.book_title && (
                          <p className="text-sm text-gray-500 mt-1">📖 {transaction.book_title}</p>
                        )}
                        <p className="text-xs text-gray-400 mt-1">{formatDate(transaction.created_at)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xl font-bold ${getTransactionColor(transaction.amount)}`}>
                        {transaction.amount > 0 ? '+' : ''}${Number(Math.abs(transaction.amount)).toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-500 capitalize mt-1">
                        {transaction.type === 'topup' && 'Поповнення'}
                        {transaction.type === 'purchase' && 'Покупка'}
                        {transaction.type === 'rental' && 'Оренда'}
                        {transaction.type === 'partial_payment' && 'Часткова оплата'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Topup Modal */}
      <PaymentModal
        isOpen={showTopupModal}
        onClose={() => setShowTopupModal(false)}
        onSubmit={handleTopupSubmit}
        amount={topupAmount}
        title="Поповнення балансу"
        description={`Поповнити баланс на $${Number(topupAmount).toFixed(2)}`}
      />
    </div>
  );
}
