import { Request, Response } from 'express';
import { pool } from '../db';

// Купити книгу назавжди
export async function buyBook(req: Request, res: Response) {
  const userId = req.auth?.userId;
  const { bookId, useBalance = true, balanceUsed = 0 } = req.body as {
    bookId: string;
    useBalance?: boolean;
    balanceUsed?: number;
  };

  try {
    // Перевірка чи книга існує
    const bookResult = await pool.query('SELECT * FROM books WHERE id = $1', [bookId]);
    if (bookResult.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const book = bookResult.rows[0];
    const price = parseFloat(book.buy_price);

    // Перевірка чи вже куплена
    const existingPurchase = await pool.query(
      'SELECT * FROM user_books WHERE user_id = $1 AND book_id = $2 AND purchase_type = $3',
      [userId, bookId, 'buy']
    );

    if (existingPurchase.rows.length > 0) {
      return res.status(400).json({ error: 'Book already purchased' });
    }

    // Логіка оплати з балансу
    if (useBalance && balanceUsed > 0) {
      // Отримуємо поточний баланс
      const userResult = await pool.query('SELECT balance FROM users WHERE id = $1', [userId]);
      const currentBalance = parseFloat(userResult.rows[0].balance);

      if (balanceUsed > currentBalance) {
        return res.status(400).json({ error: 'Insufficient balance' });
      }

      // Списуємо з балансу
      await pool.query(
        'UPDATE users SET balance = balance - $1 WHERE id = $2',
        [balanceUsed, userId]
      );

      // Записуємо транзакцію списання з балансу
      await pool.query(
        `INSERT INTO transactions (user_id, type, amount, description, book_id)
         VALUES ($1, $2, $3, $4, $5)`,
        [userId, 'purchase', -balanceUsed, `Купівля "${book.title}" з балансу`, bookId]
      );
    }

    // Додати книгу до бібліотеки користувача
    const result = await pool.query(
      `INSERT INTO user_books (user_id, book_id, purchase_type, price) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [userId, bookId, 'buy', price]
    );

    res.status(201).json({
      message: 'Book purchased successfully',
      purchase: result.rows[0],
      balanceUsed
    });
  } catch (error) {
    console.error('Error buying book:', error);
    res.status(500).json({ error: 'Failed to purchase book' });
  }
}

// Орендувати книгу (на 30 днів)
export async function rentBook(req: Request, res: Response) {
  const userId = req.auth?.userId;
  const { bookId, useBalance = true, balanceUsed = 0 } = req.body as {
    bookId: string;
    useBalance?: boolean;
    balanceUsed?: number;
  };

  try {
    // Перевірка чи книга існує
    const bookResult = await pool.query('SELECT * FROM books WHERE id = $1', [bookId]);
    if (bookResult.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const book = bookResult.rows[0];
    const price = parseFloat(book.rent_price);

    // Якщо вже купили - не можна орендувати
    const ownedBook = await pool.query(
      'SELECT * FROM user_books WHERE user_id = $1 AND book_id = $2 AND purchase_type = $3',
      [userId, bookId, 'buy']
    );

    if (ownedBook.rows.length > 0) {
      return res.status(400).json({ error: 'You already own this book' });
    }

    // Перевірка чи вже орендована і не закінчилась оренда
    const existingRent = await pool.query(
      'SELECT * FROM user_books WHERE user_id = $1 AND book_id = $2 AND purchase_type = $3 AND expires_at > NOW()',
      [userId, bookId, 'rent']
    );

    if (existingRent.rows.length > 0) {
      return res.status(400).json({ error: 'Book already rented' });
    }

    // Логіка оплати з балансу
    if (useBalance && balanceUsed > 0) {
      // Отримуємо поточний баланс
      const userResult = await pool.query('SELECT balance FROM users WHERE id = $1', [userId]);
      const currentBalance = parseFloat(userResult.rows[0].balance);

      if (balanceUsed > currentBalance) {
        return res.status(400).json({ error: 'Insufficient balance' });
      }

      // Списуємо з балансу
      await pool.query(
        'UPDATE users SET balance = balance - $1 WHERE id = $2',
        [balanceUsed, userId]
      );

      // Записуємо транзакцію списання з балансу
      await pool.query(
        `INSERT INTO transactions (user_id, type, amount, description, book_id)
         VALUES ($1, $2, $3, $4, $5)`,
        [userId, 'rental', -balanceUsed, `Оренда "${book.title}" з балансу`, bookId]
      );
    }

    // Оренда на 30 днів
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    // Якщо оренда закінчилась - оновити, інакше створити нову
    const result = await pool.query(
      `INSERT INTO user_books (user_id, book_id, purchase_type, price, expires_at) 
       VALUES ($1, $2, $3, $4, $5) 
       ON CONFLICT (user_id, book_id, purchase_type) 
       DO UPDATE SET expires_at = $5, purchased_at = NOW()
       RETURNING *`,
      [userId, bookId, 'rent', price, expiresAt]
    );

    res.status(201).json({
      message: 'Book rented successfully',
      rental: result.rows[0],
      balanceUsed
    });
  } catch (error) {
    console.error('Error renting book:', error);
    res.status(500).json({ error: 'Failed to rent book' });
  }
}

// Отримати мою бібліотеку (куплені та орендовані книги)
export async function getMyLibrary(req: Request, res: Response) {
  const userId = req.auth?.userId;

  try {
    const result = await pool.query(
      `SELECT 
        ub.*, 
        b.title, 
        b.author, 
        b.description, 
        b.cover_image,
        b.pdf_url,
        b.pages,
        b.year,
        b.avg_rating
       FROM user_books ub
       JOIN books b ON ub.book_id = b.id
       WHERE ub.user_id = $1 
       AND (ub.purchase_type = 'buy' OR (ub.purchase_type = 'rent' AND ub.expires_at > NOW()))
       ORDER BY ub.purchased_at DESC`,
      [userId]
    );

    res.json({
      books: result.rows
    });
  } catch (error) {
    console.error('Error fetching library:', error);
    res.status(500).json({ error: 'Failed to fetch library' });
  }
}

// Перевірити чи користувач має доступ до книги
export async function checkBookAccess(req: Request, res: Response) {
  const userId = req.auth?.userId;
  const { bookId } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM user_books 
       WHERE user_id = $1 AND book_id = $2 
       AND (purchase_type = 'buy' OR (purchase_type = 'rent' AND expires_at > NOW()))`,
      [userId, bookId]
    );

    res.json({
      hasAccess: result.rows.length > 0,
      access: result.rows[0] || null
    });
  } catch (error) {
    console.error('Error checking access:', error);
    res.status(500).json({ error: 'Failed to check access' });
  }
}
