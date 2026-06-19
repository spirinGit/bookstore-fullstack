import { Router } from 'express';
import { getBalance, getTransactions, topupBalance, payDifference } from '../controllers/walletController';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /wallet/balance - отримати баланс
router.get('/balance', authenticate, getBalance);

// GET /wallet/transactions - історія транзакцій
router.get('/transactions', authenticate, getTransactions);

// POST /wallet/topup - поповнити баланс
router.post('/topup', authenticate, topupBalance);

// POST /wallet/pay-difference - оплатити різницю
router.post('/pay-difference', authenticate, payDifference);

export default router;
