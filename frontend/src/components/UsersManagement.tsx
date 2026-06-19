import { useState, useEffect } from 'react';
import { usersService, type AdminUser, type UserBook } from '../services/usersService';
import { booksService } from '../services/booksService';
import type { Book } from '../types';

export default function UsersManagement() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [message, setMessage] = useState('');
  const [showLibrary, setShowLibrary] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [userBooks, setUserBooks] = useState<UserBook[]>([]);
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [showAddBook, setShowAddBook] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    gender: '',
    age: '',
    role: 'user' as 'user' | 'admin',
    balance: '0',
    password: '',
  });

  const loadUsers = async () => {
    try {
      const data = await usersService.getAllUsers();
      setUsers(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleEdit = (user: AdminUser) => {
    setEditingUser(user);
    setFormData({
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      gender: user.gender,
      age: user.age.toString(),
      role: user.role,
      balance: user.balance.toString(),
      password: '',
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (!editingUser) return;

    const userData: Partial<AdminUser> & { password?: string } = {
      email: formData.email,
      first_name: formData.first_name,
      last_name: formData.last_name,
      gender: formData.gender,
      age: parseInt(formData.age),
      role: formData.role,
      balance: parseFloat(formData.balance),
    };

    if (formData.password) {
      userData.password = formData.password;
    }

    try {
      await usersService.updateUser(editingUser.id, userData);
      setMessage('Користувача успішно оновлено');
      resetForm();
      loadUsers();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      setMessage(error.response?.data?.error || 'Помилка збереження');
    }
  };

  const handleDelete = async (id: string, email: string) => {
    if (!confirm(`Ви впевнені що хочете видалити користувача ${email}?`)) return;

    try {
      await usersService.deleteUser(id);
      setMessage('Користувача успішно видалено');
      loadUsers();
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      setMessage(error.response?.data?.error || 'Помилка видалення');
    }
  };

  const handleViewLibrary = async (userId: string) => {
    try {
      const books = await usersService.getUserLibrary(userId);
      setUserBooks(books);
      setSelectedUserId(userId);
      setShowLibrary(true);
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      setMessage(error.response?.data?.error || 'Помилка завантаження книг');
    }
  };

  const handleRemoveBookFromUser = async (bookId: string) => {
    if (!selectedUserId || !confirm('Видалити цю книгу з бібліотеки користувача?')) return;

    try {
      await usersService.removeBookFromUser(selectedUserId, bookId);
      setMessage('Книгу видалено з бібліотеки');
      handleViewLibrary(selectedUserId);
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      setMessage(error.response?.data?.error || 'Помилка видалення');
    }
  };

  const loadBooksForAdding = async () => {
    try {
      const data = await booksService.getAllBooks({ limit: 1000 });
      setAllBooks(data.books);
      setShowAddBook(true);
    } catch {
      setMessage('Помилка завантаження книг');
    }
  };

  const handleAddBookToUser = async (bookId: string, purchaseType: 'buy' | 'rent') => {
    if (!selectedUserId) return;

    try {
      await usersService.addBookToUser(selectedUserId, bookId, purchaseType);
      setMessage(`Книгу успішно додано (${purchaseType === 'buy' ? 'купівля' : 'оренда'})`);
      setShowAddBook(false);
      handleViewLibrary(selectedUserId);
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      setMessage(error.response?.data?.error || 'Помилка додавання книги');
    }
  };

  const resetForm = () => {
    setFormData({
      email: '',
      first_name: '',
      last_name: '',
      gender: '',
      age: '',
      role: 'user',
      balance: '0',
      password: '',
    });
    setEditingUser(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Користувачі</h2>
          <p className="text-gray-600">Всього: {users.length}</p>
        </div>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${
          message.includes('успішно')
            ? 'bg-green-50 border border-green-200 text-green-700'
            : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          {message}
        </div>
      )}

      {showForm && editingUser && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Редагувати користувача</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ім'я *</label>
              <input
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Прізвище *</label>
              <input
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Стать</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Не вказано</option>
                <option value="male">Чоловік</option>
                <option value="female">Жінка</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Вік</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Роль *</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as 'user' | 'admin' })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="user">Користувач</option>
                <option value="admin">Адміністратор</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Баланс *</label>
              <input
                type="number"
                step="0.01"
                value={formData.balance}
                onChange={(e) => setFormData({ ...formData, balance: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Новий пароль <span className="text-gray-500 text-xs">(залиште порожнім щоб не змінювати)</span>
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="md:col-span-2 flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 text-white py-2 px-6 rounded-lg font-medium hover:bg-indigo-700 transition"
              >
                Оновити
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 bg-gray-200 text-gray-700 py-2 px-6 rounded-lg font-medium hover:bg-gray-300 transition"
              >
                Скасувати
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Таблиця користувачів */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Користувач</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Роль</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Баланс</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Дії</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">
                    {user.first_name} {user.last_name}
                  </div>
                  <div className="text-sm text-gray-500">{user.gender}, {user.age} років</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{user.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    user.role === 'admin'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {user.role === 'admin' ? 'Адмін' : 'Користувач'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  ${Number(user.balance).toFixed(2)}
                </td>
                <td className="px-6 py-4 text-right text-sm space-x-3">
                  <button
                    onClick={() => handleViewLibrary(user.id)}
                    className="text-green-600 hover:text-green-900 font-medium"
                  >
                    📚 Книги
                  </button>
                  <button
                    onClick={() => handleEdit(user)}
                    className="text-indigo-600 hover:text-indigo-900 font-medium"
                  >
                    Редагувати
                  </button>
                  <button
                    onClick={() => handleDelete(user.id, user.email)}
                    className="text-red-600 hover:text-red-900 font-medium"
                  >
                    Видалити
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Модалка з книгами користувача */}
      {showLibrary && selectedUserId && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75" onClick={() => setShowLibrary(false)} />
            
            <div className="relative bg-white rounded-lg max-w-4xl w-full p-6 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  Бібліотека користувача ({userBooks.length} книг)
                </h3>
                <button
                  onClick={() => setShowLibrary(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <button
                onClick={loadBooksForAdding}
                className="mb-4 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                + Додати книгу користувачу
              </button>

              {showAddBook && (
                <div className="mb-6 bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
                  <h4 className="font-semibold mb-3">Виберіть книгу:</h4>
                  <div className="space-y-2">
                    {allBooks.map((book) => (
                      <div key={book.id} className="flex justify-between items-center bg-white p-3 rounded border">
                        <div>
                          <div className="font-medium">{book.title}</div>
                          <div className="text-sm text-gray-500">{book.author}</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAddBookToUser(book.id, 'buy')}
                            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                          >
                            Купівля (${book.buy_price})
                          </button>
                          <button
                            onClick={() => handleAddBookToUser(book.id, 'rent')}
                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                          >
                            Оренда (${book.rent_price})
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {userBooks.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  У користувача поки немає книг
                </div>
              ) : (
                <div className="space-y-4">
                  {userBooks.map((book) => (
                    <div key={book.user_book_id} className="flex justify-between items-center border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex gap-4">
                        {book.cover_image && (
                          <img src={book.cover_image} alt={book.title} className="w-16 h-24 object-cover rounded" />
                        )}
                        <div>
                          <h4 className="font-semibold text-lg">{book.title}</h4>
                          <p className="text-gray-600">{book.author}</p>
                          <div className="mt-2 space-x-2">
                            <span className={`px-2 py-1 text-xs font-semibold rounded ${
                              book.purchase_type === 'buy'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {book.purchase_type === 'buy' ? 'Куплена' : 'Орендована'}
                            </span>
                            <span className="text-sm text-gray-500">
                              ${book.price}
                            </span>
                            {book.expires_at && (
                              <span className="text-sm text-gray-500">
                                До: {new Date(book.expires_at).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveBookFromUser(book.id)}
                        className="text-red-600 hover:text-red-900 font-medium"
                      >
                        Видалити
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
