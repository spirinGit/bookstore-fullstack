import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { booksService } from '../services/booksService';
import { userBooksService } from '../services/reservationsService';
import { ratingsService } from '../services/ratingsService';
import { wishlistService } from '../services/wishlistService';
import { walletService } from '../services/walletService';
import PaymentModal from '../components/PaymentModal';
import { PDFViewer } from '../components/PDFViewer';
import type { Book, PaymentFormData } from '../types';
import { useAuthStore } from '../store/authStore';

export default function BookDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [message, setMessage] = useState('');
  const [myRating, setMyRating] = useState<number | null>(null);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [inWishlist, setInWishlist] = useState(false);
  const [balance, setBalance] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentType, setPaymentType] = useState<'topup' | 'purchase'>('purchase');
  const [showPaymentChoice, setShowPaymentChoice] = useState(false);
  const [pendingPurchase, setPendingPurchase] = useState<{ type: 'buy' | 'rent'; price: number } | null>(null);
  const [showPDFViewer, setShowPDFViewer] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const loadBook = async () => {
    try {
      const data = await booksService.getBookById(id!);
      setBook(data);
    } catch {
      setMessage('Не вдалося завантажити книгу');
    } finally {
      setLoading(false);
    }
  };

  const checkAccess = async () => {
    try {
      const { hasAccess: access } = await userBooksService.checkBookAccess(id!);
      setHasAccess(access);
    } catch {
      console.error('Failed to check access');
    }
  };

  const loadRating = async () => {
    try {
      const { rating } = await ratingsService.getMyRating(id!);
      setMyRating(rating);
    } catch {
      console.error('Failed to load rating');
    }
  };

  const checkWishlist = async () => {
    try {
      const { inWishlist: isInWishlist } = await wishlistService.checkInWishlist(id!);
      setInWishlist(isInWishlist);
    } catch {
      console.error('Failed to check wishlist');
    }
  };

  const loadBalance = async () => {
    try {
      const { balance: userBalance } = await walletService.getBalance();
      setBalance(userBalance);
    } catch {
      console.error('Failed to load balance');
    }
  };

  useEffect(() => {
    if (id) {
      loadBook();
      if (isAuthenticated) {
        checkAccess();
        loadRating();
        checkWishlist();
        loadBalance();
      }
    }
  }, [id, isAuthenticated]);

  const handleBuy = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!book) return;
    const price = book.buy_price;

    // Якщо є баланс - завжди показуємо вибір
    if (balance > 0) {
      setPendingPurchase({ type: 'buy', price });
      setShowPaymentChoice(true);
    } 
    // Якщо балансу немає - одразу картка
    else {
      setPaymentAmount(price);
      setPaymentType('purchase');
      setShowPaymentModal(true);
    }
  };

  const handleRent = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!book) return;
    const price = book.rent_price;

    // Якщо є баланс - завжди показуємо вибір
    if (balance > 0) {
      setPendingPurchase({ type: 'rent', price });
      setShowPaymentChoice(true);
    } 
    // Якщо балансу немає - одразу картка
    else {
      setPaymentAmount(price);
      setPaymentType('purchase');
      setShowPaymentModal(true);
    }
  };

  const purchaseWithBalance = async (type: 'buy' | 'rent', price: number) => {
    setPurchasing(true);
    setMessage('');

    try {
      if (type === 'buy') {
        await userBooksService.buyBook(id!, true, price);
        setMessage('Книгу успішно куплено з балансу! Тепер вона у вашій бібліотеці.');
      } else {
        await userBooksService.rentBook(id!, true, price);
        setMessage('Книгу успішно орендовано на 30 днів з балансу!');
      }
      setHasAccess(true);
      await loadBalance(); // Оновлюємо баланс
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      setMessage(error.response?.data?.error || 'Помилка покупки');
    } finally {
      setPurchasing(false);
    }
  };

  const handleBalancePayment = async () => {
    if (!pendingPurchase) return;
    setShowPaymentChoice(false);
    await purchaseWithBalance(pendingPurchase.type, pendingPurchase.price);
  };

  const handlePartialPayment = async () => {
    if (!pendingPurchase) return;
    
    setShowPaymentChoice(false);
    
    // Спочатку списуємо баланс
    setPurchasing(true);
    setMessage('');

    try {
      if (pendingPurchase.type === 'buy') {
        await userBooksService.buyBook(id!, true, balance);
      } else {
        await userBooksService.rentBook(id!, true, balance);
      }

      // Тепер відкриваємо модалку для оплати різниці
      const difference = pendingPurchase.price - balance;
      setPaymentAmount(difference);
      setPaymentType('purchase');
      setShowPaymentModal(true);
      await loadBalance();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      setMessage(error.response?.data?.error || 'Помилка часткової оплати');
    } finally {
      setPurchasing(false);
    }
  };

  const handleFullCardPayment = () => {
    if (!pendingPurchase) return;
    
    setShowPaymentChoice(false);
    setPaymentAmount(pendingPurchase.price);
    setPaymentType('purchase');
    setShowPaymentModal(true);
  };

  const handlePaymentSubmit = async (paymentData: PaymentFormData) => {
    if (!pendingPurchase) {
      // Якщо це не часткова оплата, а повна оплата з картки
      if (paymentType === 'purchase') {
        // Потрібно викликати payDifference з повною сумою
        try {
          const type = book?.buy_price === paymentAmount ? 'buy' : 'rent';
          await walletService.payDifference(paymentAmount, paymentData, id!, type);
          
          if (type === 'buy') {
            await userBooksService.buyBook(id!, false, 0);
            setMessage('Книгу успішно куплено! Тепер вона у вашій бібліотеці.');
          } else {
            await userBooksService.rentBook(id!, false, 0);
            setMessage('Книгу успішно орендовано на 30 днів!');
          }
          
          setHasAccess(true);
          await loadBalance();
          setPendingPurchase(null);
        } catch (err) {
          const error = err as { response?: { data?: { error?: string } } };
          throw new Error(error.response?.data?.error || 'Помилка оплати');
        }
      }
    } else {
      // Часткова оплата - платимо різницю
      try {
        await walletService.payDifference(paymentAmount, paymentData, id!, pendingPurchase.type);
        
        if (pendingPurchase.type === 'buy') {
          setMessage('Книгу успішно куплено! Тепер вона у вашій бібліотеці.');
        } else {
          setMessage('Книгу успішно орендовано на 30 днів!');
        }
        
        setHasAccess(true);
        await loadBalance();
        setPendingPurchase(null);
      } catch (err) {
        const error = err as { response?: { data?: { error?: string } } };
        throw new Error(error.response?.data?.error || 'Помилка оплати різниці');
      }
    }
  };

  const handleRating = async (rating: number) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const result = await ratingsService.rateBook(id!, rating);
      setMyRating(rating);
      // Оновлюємо avg_rating книги
      if (book) {
        setBook({ ...book, avg_rating: result.avgRating });
      }
      setMessage(`Ви поставили оцінку ${rating}/5!`);
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setMessage('Помилка оцінювання');
    }
  };

  const handleWishlistToggle = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      if (inWishlist) {
        await wishlistService.removeFromWishlist(id!);
        setInWishlist(false);
        setMessage('Видалено з wishlist');
      } else {
        await wishlistService.addToWishlist(id!);
        setInWishlist(true);
        setMessage('Додано в wishlist!');
      }
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setMessage('Помилка з wishlist');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Книгу не знайдено</h2>
          <button
            onClick={() => navigate('/books')}
            className="mt-4 text-indigo-600 hover:text-indigo-700"
          >
            Повернутись до каталогу
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/books')}
          className="mb-6 flex items-center text-gray-600 hover:text-gray-900 transition"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Назад до каталогу
        </button>

        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.includes('успішно') 
              ? 'bg-green-50 border border-green-200 text-green-700' 
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}>
            {message}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-3 gap-8 p-8">
            <div className="md:col-span-1">
              <div className="aspect-[2/3] bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden">
                {book.cover_image ? (
                  <img
                    src={book.cover_image}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <svg
                      className="w-24 h-24 text-gray-400"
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
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-2 space-y-6">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
                    <p className="text-xl text-gray-600 mt-2">{book.author}</p>
                  </div>
                  {isAuthenticated && (
                    <button
                      onClick={handleWishlistToggle}
                      className={`ml-4 p-3 rounded-full transition ${
                        inWishlist 
                          ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      title={inWishlist ? 'Видалити з wishlist' : 'Додати в wishlist'}
                    >
                      <svg className="w-6 h-6" fill={inWishlist ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* Загальний рейтинг */}
                {book.avg_rating && book.avg_rating > 0 && (
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-lg font-medium text-gray-700">{Number(book.avg_rating).toFixed(1)}</span>
                    <span className="text-sm text-gray-500">(середній рейтинг)</span>
                  </div>
                )}

                {/* Ваш рейтинг */}
                {isAuthenticated && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      {myRating ? 'Ваша оцінка:' : 'Оцініть книгу:'}
                    </p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="focus:outline-none transition-transform hover:scale-110"
                        >
                          <svg
                            className={`w-8 h-8 ${
                              (hoverRating !== null ? star <= hoverRating : star <= (myRating || 0))
                                ? 'text-yellow-500'
                                : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </button>
                      ))}
                      {myRating && (
                        <span className="ml-2 text-sm text-gray-600">({myRating}/5)</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {book.description && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Опис</h3>
                  <p className="text-gray-700 leading-relaxed">{book.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-200">
                {book.year && (
                  <div>
                    <p className="text-sm text-gray-500">Рік</p>
                    <p className="text-lg font-medium text-gray-900">{book.year}</p>
                  </div>
                )}
                {book.pages && (
                  <div>
                    <p className="text-sm text-gray-500">Сторінок</p>
                    <p className="text-lg font-medium text-gray-900">{book.pages}</p>
                  </div>
                )}
              </div>

              {hasAccess ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <svg
                      className="w-12 h-12 text-green-500 mx-auto mb-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="text-lg font-semibold text-green-900">У вас є доступ до цієї книги</p>
                    <button
                      onClick={() => navigate('/my-library')}
                      className="mt-4 text-green-700 hover:text-green-800 font-medium"
                    >
                      Перейти до моєї бібліотеки →
                    </button>
                  </div>

                  {/* PDF Reading Options */}
                  {book.pdf_url && (
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <span className="text-2xl">📚</span>
                        Читати книгу
                      </h3>
                      <div className="flex gap-3">
                        <button
                          onClick={() => setShowPDFViewer(true)}
                          className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition flex items-center justify-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          📖 Читати онлайн
                        </button>
                        <a
                          href={book.pdf_url}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-white border-2 border-indigo-600 text-indigo-600 py-3 px-6 rounded-lg font-semibold hover:bg-indigo-50 transition flex items-center justify-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          ⬇️ Завантажити PDF
                        </a>
                      </div>
                      <p className="text-xs text-gray-600 mt-3 text-center">
                        💡 Онлайн читалка працює у вашому браузері
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {isAuthenticated && balance > 0 && (
                    <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 text-center">
                      <p className="text-sm text-indigo-700">
                        💰 Ваш баланс: <span className="font-bold">${Number(balance).toFixed(2)}</span>
                      </p>
                    </div>
                  )}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleRent}
                      disabled={purchasing}
                      className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {purchasing ? 'Обробка...' : `Орендувати за $${book.rent_price}`}
                    </button>
                    <button
                      onClick={handleBuy}
                      disabled={purchasing}
                      className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {purchasing ? 'Обробка...' : `Купити за $${book.buy_price}`}
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 text-center">
                    Оренда на 30 днів | Покупка назавжди
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSubmit={handlePaymentSubmit}
        amount={paymentAmount}
        title={paymentType === 'topup' ? 'Поповнення балансу' : 'Оплата покупки'}
        description={paymentType === 'purchase' && pendingPurchase ? `Оплата різниці: $${Number(paymentAmount).toFixed(2)}` : undefined}
      />

      {/* Payment Choice Modal */}
      {showPaymentChoice && pendingPurchase && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={() => setShowPaymentChoice(false)}
            />
            <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Виберіть спосіб оплати</h3>
              
              <div className="bg-indigo-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700">Вартість:</span>
                  <span className="font-bold text-lg">${Number(pendingPurchase.price).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700">Ваш баланс:</span>
                  <span className="font-bold text-lg text-green-600">${Number(balance).toFixed(2)}</span>
                </div>
                {balance < pendingPurchase.price && (
                  <div className="border-t border-indigo-200 mt-2 pt-2 flex justify-between items-center">
                    <span className="text-gray-700">До оплати карткою:</span>
                    <span className="font-bold text-lg text-indigo-600">${Number(Number(pendingPurchase.price) - Number(balance)).toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {/* Якщо балансу вистачає - показуємо кнопку оплати з балансу */}
                {balance >= pendingPurchase.price && (
                  <button
                    onClick={handleBalancePayment}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 transition"
                  >
                    💰 Оплатити з балансу
                    <div className="text-sm opacity-90 mt-1">
                      Списати ${Number(pendingPurchase.price).toFixed(2)} з балансу
                    </div>
                  </button>
                )}

                {/* Якщо балансу не вистачає - показуємо часткову оплату */}
                {balance < pendingPurchase.price && balance > 0 && (
                  <button
                    onClick={handlePartialPayment}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition"
                  >
                    💰 Часткова оплата
                    <div className="text-sm opacity-90 mt-1">
                      Списати ${Number(balance).toFixed(2)} з балансу + картка
                    </div>
                  </button>
                )}
                
                <button
                  onClick={handleFullCardPayment}
                  className="w-full bg-gray-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-gray-700 transition"
                >
                  💳 Оплатити повну суму карткою
                  <div className="text-sm opacity-90 mt-1">
                    ${Number(pendingPurchase.price).toFixed(2)} картою
                  </div>
                </button>

                <button
                  onClick={() => setShowPaymentChoice(false)}
                  className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Скасувати
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PDF Viewer Modal */}
      {book && book.pdf_url && (
        <PDFViewer
          isOpen={showPDFViewer}
          onClose={() => setShowPDFViewer(false)}
          pdfUrl={book.pdf_url}
          bookTitle={book.title}
        />
      )}
    </div>
  );
}
