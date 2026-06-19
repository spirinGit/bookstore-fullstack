import { Request, Response } from 'express';
import { pool } from '../db';

// Оновити середній рейтинг книги
async function updateBookAvgRating(bookId: string) {
  const result = await pool.query(
    'SELECT AVG(rating)::numeric(3,2) as avg_rating FROM ratings WHERE book_id = $1',
    [bookId]
  );
  const avgRating = result.rows[0]?.avg_rating || 0;
  
  await pool.query(
    'UPDATE books SET avg_rating = $1 WHERE id = $2',
    [avgRating, bookId]
  );
  
  return avgRating;
}

// Поставити або оновити рейтинг
export async function rateBook(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  const bookId = req.params.bookId;
  const { rating } = req.body as { rating: number };

  // Валідація рейтингу
  if (!rating || rating < 1 || rating > 5 || !Number.isInteger(rating)) {
    return res.status(400).json({ error: 'Rating must be an integer between 1 and 5' });
  }

  try {
    // Перевіряємо, чи існує книга
    const bookCheck = await pool.query('SELECT id FROM books WHERE id = $1', [bookId]);
    if (bookCheck.rowCount === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    // Вставляємо або оновлюємо рейтинг
    await pool.query(
      `INSERT INTO ratings (user_id, book_id, rating, updated_at) 
       VALUES ($1, $2, $3, now())
       ON CONFLICT (user_id, book_id) 
       DO UPDATE SET rating = $3, updated_at = now()`,
      [userId, bookId, rating]
    );

    // Оновлюємо середній рейтинг книги
    const avgRating = await updateBookAvgRating(bookId);

    res.json({ 
      message: 'Rating submitted successfully', 
      rating,
      avgRating 
    });
  } catch (error) {
    console.error('Error rating book:', error);
    res.status(500).json({ error: 'Failed to rate book' });
  }
}

// Отримати мій рейтинг для книги
export async function getMyRating(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  const bookId = req.params.bookId;

  try {
    const result = await pool.query(
      'SELECT rating FROM ratings WHERE user_id = $1 AND book_id = $2',
      [userId, bookId]
    );

    if (result.rowCount === 0) {
      return res.json({ rating: null });
    }

    res.json({ rating: result.rows[0].rating });
  } catch (error) {
    console.error('Error getting rating:', error);
    res.status(500).json({ error: 'Failed to get rating' });
  }
}
