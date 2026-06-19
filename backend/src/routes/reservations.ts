import { Router } from 'express';
import { reserveBook, listReservations, myReservations, usersWithReservations } from '../controllers/reservationsController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/books/:id/reserve', authenticate, authorize(['user','admin']), reserveBook);
router.get('/my', authenticate, authorize(['user','admin']), myReservations);
router.get('/', authenticate, authorize(['admin']), listReservations);
router.get('/users', authenticate, authorize(['admin']), usersWithReservations);

export default router;
