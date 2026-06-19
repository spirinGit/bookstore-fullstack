import { Request, Response } from 'express';
import { pool } from '../db';

// Додати книгу в wishlist
export async function addToWishlist(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  const bookId = req.params.bookId;

  try {
    // Перевіряємо, чи існує книга
    const bookCheck = await pool.query('SELECT id FROM books WHERE id = $1', [bookId]);
    if (bookCheck.rowCount === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Додаємо в wishlist (ігноруємо, якщо вже є)
    await pool.query(
      `INSERT INTO wishlist (user_id, book_id) 
       VALUES ($1, $2)
       ON CONFLICT (user_id, book_id) DO NOTHING`,
      [userId, bookId]
    );

    res.json({ message: 'Added to wishlist' });
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    res.status(500).json({ error: 'Failed to add to wishlist' });
  }
}

// Видалити книгу з wishlist
export async function removeFromWishlist(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  const bookId = req.params.bookId;

  try {
    await pool.query(
      'DELETE FROM wishlist WHERE user_id = $1 AND book_id = $2',
      [userId, bookId]
    );

    res.json({ message: 'Removed from wishlist' });
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    res.status(500).json({ error: 'Failed to remove from wishlist' });
  }
}

// Отримати мій wishlist
export async function getMyWishlist(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const result = await pool.query(
      `SELECT 
        w.id as wishlist_id,
        w.created_at as added_at,
        b.id,
        b.title,
        b.author,
        b.description,
        b.pages,
        b.year,
        b.avg_rating,
        b.rent_price,
        b.buy_price,
        b.cover_image
       FROM wishlist w
       JOIN books b ON w.book_id = b.id
       WHERE w.user_id = $1
       ORDER BY w.created_at DESC`,
      [userId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error getting wishlist:', error);
    res.status(500).json({ error: 'Failed to get wishlist' });
  }
}

// Перевірити чи книга в wishlist
export async function checkInWishlist(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  const bookId = req.params.bookId;

  try {
    const result = await pool.query(
      'SELECT id FROM wishlist WHERE user_id = $1 AND book_id = $2',
      [userId, bookId]
    );

    res.json({ inWishlist: result.rowCount > 0 });
  } catch (error) {
    console.error('Error checking wishlist:', error);
    res.status(500).json({ error: 'Failed to check wishlist' });
  }
}
