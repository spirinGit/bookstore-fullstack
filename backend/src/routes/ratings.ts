import { Router } from 'express';
import { rateBook, getMyRating } from '../controllers/ratingsController';
import { authenticate } from '../middleware/auth';

const router = Router();

// POST /ratings/:bookId - поставити рейтинг
router.post('/:bookId', authenticate, rateBook);

// GET /ratings/:bookId/my - отримати мій рейтинг
router.get('/:bookId/my', authenticate, getMyRating);

export default router;
