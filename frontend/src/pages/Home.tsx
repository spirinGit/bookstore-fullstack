import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Home() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="text-center px-4">
        <div className="mb-8">
          <svg
            className="w-24 h-24 text-white mx-auto mb-6 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          Онлайн Бібліотека BookStore
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 drop-shadow">
          Читайте улюблені книги де завгодно і коли завгодно
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {isAuthenticated ? (
            <>
              <Link
                to="/books"
                className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Переглянути каталог
              </Link>
              <Link
                to="/my-library"
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg border-2 border-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Моя бібліотека
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Почати зараз
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white shadow-lg hover:bg-white hover:text-indigo-600 transition-all duration-200"
              >
                Увійти
              </Link>
            </>
          )}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <div className="text-4xl mb-3">📚</div>
            <h3 className="font-semibold text-lg mb-2">Велика колекція</h3>
            <p className="text-sm text-white/80">Тисячі книг різних жанрів</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="font-semibold text-lg mb-2">Оренда або покупка</h3>
            <p className="text-sm text-white/80">Виберіть зручний для вас варіант</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <div className="text-4xl mb-3">📱</div>
            <h3 className="font-semibold text-lg mb-2">Доступ завжди</h3>
            <p className="text-sm text-white/80">Читайте на будь-якому пристрої</p>
          </div>
        </div>
      </div>
    </div>
  );
}
