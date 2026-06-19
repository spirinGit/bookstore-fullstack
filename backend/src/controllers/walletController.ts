import { Request, Response } from 'express';
import { pool } from '../db';

// Валідація тестових карток
function validateTestCard(cardNumber: string): { valid: boolean; message?: string } {
  const cleaned = cardNumber.replace(/\s/g, '');
  
  // Успішні картки
  if (cleaned === '4242424242424242') {
    return { valid: true };
  }
  
  // Помилкові картки
  if (cleaned === '4000000000000002') {
    return { valid: false, message: 'Картку відхилено' };
  }
  if (cleaned === '4000000000000069') {
    return { valid: false, message: 'Термін дії картки закінчився' };
  }
  if (cleaned === '4000000000000127') {
    return { valid: false, message: 'Недостатньо коштів на картці' };
  }
  
  // За замовчуванням - невалідна картка
  return { valid: false, message: 'Невалідний номер картки' };
}

// Отримати баланс користувача
export async function getBalance(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const result = await pool.query(
      'SELECT balance FROM users WHERE id = $1',
      [userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ balance: parseFloat(result.rows[0].balance) || 0 });
  } catch (error) {
    console.error('Error getting balance:', error);
    res.status(500).json({ error: 'Failed to get balance' });
  }
}

// Отримати історію транзакцій
export async function getTransactions(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const result = await pool.query(
      `SELECT 
        t.id,
        t.type,
        t.amount,
        t.description,
        t.created_at,
        b.title as book_title
       FROM transactions t
       LEFT JOIN books b ON t.book_id = b.id
       WHERE t.user_id = $1
       ORDER BY t.created_at DESC
       LIMIT 50`,
      [userId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error getting transactions:', error);
    res.status(500).json({ error: 'Failed to get transactions' });
  }
}

// Поповнити баланс (mock payment)
export async function topupBalance(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  const { amount, cardNumber, cvv, expiry, cardholderName } = req.body as {
    amount: number;
    cardNumber: string;
    cvv: string;
    expiry: string;
    cardholderName: string;
  };

  // Валідація
  if (!amount || amount <= 0 || amount > 1000) {
    return res.status(400).json({ error: 'Сума повинна бути від $0.01 до $1000' });
  }

  if (!cardNumber || !cvv || !expiry || !cardholderName) {
    return res.status(400).json({ error: 'Всі поля обов\'язкові' });
  }

  // Валідація картки
  const cardValidation = validateTestCard(cardNumber);
  if (!cardValidation.valid) {
    return res.status(400).json({ error: cardValidation.message });
  }

  try {
    // Імітація затримки обробки платежу
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Оновлюємо баланс
    await pool.query(
      'UPDATE users SET balance = balance + $1 WHERE id = $2',
      [amount, userId]
    );

    // Записуємо транзакцію
    await pool.query(
      `INSERT INTO transactions (user_id, type, amount, description)
       VALUES ($1, $2, $3, $4)`,
      [userId, 'topup', amount, `Поповнення балансу картою **** ${cardNumber.slice(-4)}`]
    );

    // Отримуємо новий баланс
    const result = await pool.query(
      'SELECT balance FROM users WHERE id = $1',
      [userId]
    );

    res.json({
      success: true,
      message: 'Баланс успішно поповнено!',
      newBalance: parseFloat(result.rows[0].balance)
    });
  } catch (error) {
    console.error('Error topping up balance:', error);
    res.status(500).json({ error: 'Помилка поповнення балансу' });
  }
}

// Оплатити різницю (коли balance < price)
export async function payDifference(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  const { amount, cardNumber, cvv, expiry, cardholderName, bookId, purchaseType } = req.body as {
    amount: number;
    cardNumber: string;
    cvv: string;
    expiry: string;
    cardholderName: string;
    bookId: string;
    purchaseType: 'rent' | 'buy';
  };

  // Валідація
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Невалідна сума' });
  }

  if (!cardNumber || !cvv || !expiry || !cardholderName) {
    return res.status(400).json({ error: 'Всі поля обов\'язкові' });
  }

  if (!bookId || !purchaseType) {
    return res.status(400).json({ error: 'Відсутні дані про книгу' });
  }

  // Валідація картки
  const cardValidation = validateTestCard(cardNumber);
  if (!cardValidation.valid) {
    return res.status(400).json({ error: cardValidation.message });
  }

  try {
    // Імітація затримки обробки платежу
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Отримуємо інформацію про книгу
    const bookResult = await pool.query(
      'SELECT title, rent_price, buy_price FROM books WHERE id = $1',
      [bookId]
    );

    if (bookResult.rowCount === 0) {
      return res.status(404).json({ error: 'Книга не знайдена' });
    }

    const book = bookResult.rows[0];
    const totalPrice = purchaseType === 'rent' ? parseFloat(book.rent_price) : parseFloat(book.buy_price);

    // Записуємо транзакцію оплати різниці
    await pool.query(
      `INSERT INTO transactions (user_id, type, amount, description, book_id)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        userId,
        'partial_payment',
        amount,
        `Часткова оплата ${purchaseType === 'rent' ? 'оренди' : 'купівлі'} "${book.title}" картою **** ${cardNumber.slice(-4)}`,
        bookId
      ]
    );

    res.json({
      success: true,
      message: 'Оплата успішна!',
      paidAmount: amount
    });
  } catch (error) {
    console.error('Error paying difference:', error);
    res.status(500).json({ error: 'Помилка оплати' });
  }
}
