import { Router } from 'express';
import { buyBook, rentBook, getMyLibrary, checkBookAccess } from '../controllers/userBooksController';
import { authenticate } from '../middleware/auth';

const router = Router();

// Всі роути потребують аутентифікації
router.use(authenticate);

// Купити книгу
router.post('/buy', buyBook);

// Орендувати книгу
router.post('/rent', rentBook);

// Отримати мою бібліотеку
router.get('/my-library', getMyLibrary);

// Перевірити доступ до книги
router.get('/access/:bookId', checkBookAccess);

export default router;
