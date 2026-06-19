import { Router } from 'express';
import { 
  listUsers, 
  getUserById, 
  getUserLibrary, 
  updateUser, 
  deleteUser,
  addBookToUser,
  removeBookFromUser
} from '../controllers/usersController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Всі routes тільки для адміна
router.get('/', authenticate, authorize(['admin']), listUsers);
router.get('/:id', authenticate, authorize(['admin']), getUserById);
router.get('/:id/library', authenticate, authorize(['admin']), getUserLibrary);
router.put('/:id', authenticate, authorize(['admin']), updateUser);
router.delete('/:id', authenticate, authorize(['admin']), deleteUser);
router.post('/:id/books', authenticate, authorize(['admin']), addBookToUser);
router.delete('/:id/books/:bookId', authenticate, authorize(['admin']), removeBookFromUser);

export default router;
