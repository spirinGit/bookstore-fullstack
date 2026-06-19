import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useState, useEffect } from 'react';
import { walletService } from '../services/walletService';
import PaymentModal from './PaymentModal';
import UserProfile from './UserProfile';
import type { PaymentFormData } from '../types';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [balance, setBalance] = useState(0);
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [topupAmount, setTopupAmount] = useState(0);

  const loadBalance = async () => {
    try {
      const { balance: userBalance } = await walletService.getBalance();
      setBalance(userBalance);
    } catch {
      console.error('Failed to load balance');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadBalance();
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleTopupClick = () => {
    setTopupAmount(10); // Default $10
    setShowTopupModal(true);
  };

  const handleTopupSubmit = async (paymentData: PaymentFormData) => {
    try {
      await walletService.topupBalance(topupAmount, paymentData);
      await loadBalance();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      throw new Error(error.response?.data?.error || 'Помилка поповнення балансу');
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <svg
                className="w-8 h-8 text-indigo-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <span className="ml-2 text-xl font-bold text-gray-900">BookStore</span>
            </Link>

            {isAuthenticated && (
              <div className="ml-10 flex items-center space-x-4">
                <Link
                  to="/books"
                  className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  Каталог
                </Link>
                <Link
                  to="/my-library"
                  className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  Моя бібліотека
                </Link>
                <Link
                  to="/wishlist"
                  className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Wishlist
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition"
                  >
                    Адмін панель
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link
                  to="/wallet"
                  className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 px-4 py-2 rounded-lg hover:from-green-100 hover:to-emerald-100 transition"
                >
                  <span className="text-2xl">💰</span>
                  <span className="font-bold text-green-700">${Number(balance).toFixed(2)}</span>
                </Link>
                <button
                  onClick={handleTopupClick}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition flex items-center gap-1"
                  title="Поповнити баланс"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Поповнити
                </button>
                <button
                  onClick={() => setShowProfileModal(true)}
                  className="text-sm text-gray-600 hover:text-indigo-600 font-medium transition flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50"
                  title="Відкрити профіль"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {user?.email}
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
                >
                  Вийти
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-indigo-600 px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  Увійти
                </Link>
                <Link
                  to="/register"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
                >
                  Реєстрація
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Topup Modal */}
      <PaymentModal
        isOpen={showTopupModal}
        onClose={() => setShowTopupModal(false)}
        onSubmit={handleTopupSubmit}
        amount={topupAmount}
        title="Поповнення балансу"
        description="Введіть дані картки для поповнення балансу"
      />

      {/* User Profile Modal */}
      <UserProfile
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />
    </nav>
  );
}
