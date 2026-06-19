import { Router } from 'express';
import { addToWishlist, removeFromWishlist, getMyWishlist, checkInWishlist } from '../controllers/wishlistController';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /wishlist - отримати мій wishlist
router.get('/', authenticate, getMyWishlist);

// POST /wishlist/:bookId - додати книгу в wishlist
router.post('/:bookId', authenticate, addToWishlist);

// DELETE /wishlist/:bookId - видалити книгу з wishlist
router.delete('/:bookId', authenticate, removeFromWishlist);

// GET /wishlist/:bookId/check - перевірити чи книга в wishlist
router.get('/:bookId/check', authenticate, checkInWishlist);

export default router;
