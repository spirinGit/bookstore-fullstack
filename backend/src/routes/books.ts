import { Router } from 'express';
import { listBooks, getBook, addBook, updateBook, deleteBook } from '../controllers/booksController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();
router.get('/', listBooks);
router.get('/:id', getBook);
router.post('/', authenticate, authorize(['admin']), addBook);
router.put('/:id', authenticate, authorize(['admin']), updateBook);
router.delete('/:id', authenticate, authorize(['admin']), deleteBook);

export default router;
