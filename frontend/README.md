# Frontend - Library Management System

Сучасний React frontend з TypeScript, Vite, Tailwind CSS та іншими технологіями.

## Технології

- **React 18** - UI бібліотека
- **TypeScript** - типізація
- **Vite** - швидкий bundler та dev server
- **React Router** - маршрутизація
- **Tailwind CSS** - utility-first CSS фреймворк
- **Axios** - HTTP клієнт для API запитів
- **Zustand** - легкий state management

## Структура проекту

```
src/
├── components/     # Переіспользуємі React компоненти
├── pages/          # Сторінки додатку (роути)
├── services/       # API сервіси та HTTP клієнти
├── store/          # Zustand stores для state management
├── hooks/          # Custom React hooks
├── utils/          # Допоміжні функції
├── types/          # TypeScript типи та інтерфейси
├── App.tsx         # Головний компонент
└── main.tsx        # Точка входу
```

## Встановлення

```bash
npm install
```

## Запуск

```bash
# Development сервер
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Конфігурація

Створіть файл `.env` на основі `.env.example`:

```bash
cp .env.example .env
```

Налаштуйте URL вашого backend API:

```
VITE_API_URL=http://localhost:3000/api
```

## Особливості

### API клієнт (Axios)
- Автоматичне додавання JWT токену до запитів
- Обробка 401 помилок (автоматичний redirect на login)
- Базова конфігурація в `src/services/api.ts`

### State Management (Zustand)
- Auth store для управління аутентифікацією
- Persist middleware для збереження стану в localStorage
- Приклад в `src/store/authStore.ts`

### Маршрутизація
- React Router v6
- Базова конфігурація в `App.tsx`

### Стилізація
- Tailwind CSS для швидкої розробки UI
- Responsive дизайн
- Dark mode support (можна додати)

## Додавання нових компонентів

```bash
# Створити новий компонент
# src/components/MyComponent.tsx

export default function MyComponent() {
  return <div>My Component</div>;
}
```

## Додавання нових сторінок

1. Створіть файл в `src/pages/`
2. Додайте роут в `App.tsx`

```tsx
<Route path="/my-page" element={<MyPage />} />
```

## Робота з API

Використовуйте `api` інстанс з `src/services/api.ts`:

```tsx
import { api } from '../services/api';

// GET запит
const response = await api.get('/books');

// POST запит
const response = await api.post('/books', { title: 'Book Title' });
```

## Типізація

Всі типи знаходяться в `src/types/index.ts`. Додайте нові типи там:

```tsx
export interface MyType {
  id: string;
  name: string;
}
```

## Корисні команди

```bash
# Перевірка типів
npx tsc --noEmit

# Lint
npm run lint
```

## Відомі проблеми

⚠️ **Версія Node.js**: Проект створений з Vite 8, який потребує Node.js 20.19+ або 22.12+. Якщо у вас старіша версія, можливі проблеми з запуском. Рекомендується оновити Node.js.

## Подальший розвиток

- [ ] Додати сторінки Login/Register
- [ ] Створити компоненти для Books, Reservations
- [ ] Додати захищені роути (PrivateRoute)
- [ ] Реалізувати admin панель
- [ ] Додати обробку помилок (error boundaries)
- [ ] Налаштувати toast notifications
- [ ] Додати loading states

