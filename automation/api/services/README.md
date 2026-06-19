# API Services Documentation

## Структура сервісів

API клієнти організовані за доменами з можливістю агрегації через `ApiServices`.

---

## 🎯 ApiServices - Агрегатор сервісів

Клас `ApiServices` об'єднує всі API сервіси в один об'єкт з спільним контекстом та токеном.

```typescript
export class ApiServices {
  public readonly auth: Auth;
  public readonly books: BooksService;
  public readonly users: UsersService;
  public readonly reservations: ReservationsService;
}
```

---

## 🔧 Fixtures

### `adminApi` - Всі сервіси з токеном адміна

Автоматично логіниться як адмін і створює контекст з токеном.

```typescript
test('admin operations', async ({ adminApi }) => {
  // Всі сервіси вже мають токен адміна
  const users = await adminApi.users.getAllUsers();
  const books = await adminApi.books.getAllBooks();
  
  await adminApi.books.addBook({
    title: "New Book",
    author: "Admin"
  });
  
  const reservations = await adminApi.reservations.getAllReservations();
});
```

### `userApi` - Фабрика для створення API з токеном користувача

Функція, яка створює `ApiServices` з токеном конкретного користувача.

```typescript
test('user operations', async ({ authService, userApi }) => {
  // 1. Зареєструвати користувача
  await authService.register({
    email: "user@example.com",
    password: "secret123",
    username: "testuser"
  });
  
  // 2. Створити API з токеном цього користувача
  const api = await userApi({
    email: "user@example.com",
    password: "secret123"
  });
  
  // 3. Використовувати сервіси з токеном користувача
  const myReservations = await api.reservations.getMyReservations();
  
  await api.reservations.reserveBook("book-id", {
    start_date: "2026-06-01",
    end_date: "2026-06-10"
  });
});
```

### Окремі сервіси (без автентифікації)

Для публічних endpoints або ручного керування токенами:

```typescript
test('public access', async ({ booksService, authService }) => {
  // Публічний доступ до книг
  const books = await booksService.getAllBooks();
  
  // Реєстрація
  await authService.register({...});
});
```

---

## 🚀 Переваги нової структури

1. **Єдиний точка доступу** - `adminApi` замість багатьох окремих fixtures
2. **Автоматична автентифікація** - токен встановлюється один раз для всіх сервісів
3. **Чистий синтаксис** - `adminApi.users.getAllUsers()` замість ручного управління токенами
4. **Гнучкість** - можна використовувати як агрегатор, так і окремі сервіси
5. **Type safety** - всі типи визначені та експортовані

---

## 📋 Приклади

### Адмінські операції
```typescript
test('admin workflow', async ({ adminApi }) => {
  const users = await adminApi.users.getAllUsers();
  const books = await adminApi.books.getAllBooks();
  
  await adminApi.books.addBook({
    title: "New Book",
    author: "Admin"
  });
});
```

### Користувацькі операції
```typescript
test('user workflow', async ({ authService, userApi }) => {
  await authService.register({
    email: "user@example.com",
    password: "secret123"
  });
  
  const api = await userApi({
    email: "user@example.com",
    password: "secret123"
  });
  
  const books = await api.books.getAllBooks();
  await api.reservations.reserveBook(books[0].id, {
    start_date: "2026-06-01",
    end_date: "2026-06-10"
  });
});
```
