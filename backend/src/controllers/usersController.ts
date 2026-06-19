import { Request, Response } from 'express';
import { pool } from '../db';
import bcrypt from 'bcryptjs';

// Отримати список всіх користувачів (для адміна)
export async function listUsers(req: Request, res: Response) {
  try {
    const result = await pool.query(
      `SELECT id, email, first_name, last_name, gender, age, role, balance, created_at 
       FROM users 
       ORDER BY created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error listing users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
}

// Отримати деталі користувача
export async function getUserById(req: Request, res: Response) {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'SELECT id, email, first_name, last_name, gender, age, role, balance, created_at FROM users WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
}

// Отримати бібліотеку користувача (його книги)
export async function getUserLibrary(req: Request, res: Response) {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `SELECT 
        ub.id as user_book_id,
        ub.purchase_type,
        ub.price,
        ub.expires_at,
        ub.purchased_at,
        b.*
       FROM user_books ub
       JOIN books b ON b.id = ub.book_id
       WHERE ub.user_id = $1
       AND (ub.purchase_type = 'buy' OR (ub.purchase_type = 'rent' AND ub.expires_at > NOW()))
       ORDER BY ub.purchased_at DESC`,
      [id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching user library:', error);
    res.status(500).json({ error: 'Failed to fetch user library' });
  }
}

// Оновити користувача
export async function updateUser(req: Request, res: Response) {
  const { id } = req.params;
  const { email, first_name, last_name, gender, age, role, balance, password } = req.body;

  try {
    // Перевірка чи існує користувач
    const userCheck = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    if (userCheck.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Якщо оновлюємо пароль
    let updateQuery = `
      UPDATE users 
      SET email = $1, first_name = $2, last_name = $3, gender = $4, age = $5, role = $6, balance = $7
      WHERE id = $8
      RETURNING id, email, first_name, last_name, gender, age, role, balance, created_at
    `;
    let params = [email, first_name, last_name, gender, age, role, balance, id];

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateQuery = `
        UPDATE users 
        SET email = $1, first_name = $2, last_name = $3, gender = $4, age = $5, role = $6, balance = $7, password_hash = $9
        WHERE id = $8
        RETURNING id, email, first_name, last_name, gender, age, role, balance, created_at
      `;
      params = [email, first_name, last_name, gender, age, role, balance, id, hashedPassword];
    }

    const result = await pool.query(updateQuery, params);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
}

// Видалити користувача
export async function deleteUser(req: Request, res: Response) {
  const { id } = req.params;

  try {
    // Спочатку видаляємо всі пов'язані записи
    await pool.query('DELETE FROM user_books WHERE user_id = $1', [id]);
    await pool.query('DELETE FROM ratings WHERE user_id = $1', [id]);
    await pool.query('DELETE FROM wishlist WHERE user_id = $1', [id]);
    await pool.query('DELETE FROM transactions WHERE user_id = $1', [id]);
    
    // Потім видаляємо користувача
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
}

// Додати книгу користувачу (адмін може додати книгу вручну)
export async function addBookToUser(req: Request, res: Response) {
  const { id } = req.params; // userId
  const { bookId, purchaseType, price } = req.body; // purchaseType: 'buy' або 'rent'

  try {
    // Перевірка чи існує користувач
    const userCheck = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    if (userCheck.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Перевірка чи існує книга
    const bookCheck = await pool.query('SELECT * FROM books WHERE id = $1', [bookId]);
    if (bookCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const book = bookCheck.rows[0];
    const finalPrice = price || (purchaseType === 'buy' ? book.buy_price : book.rent_price);

    let expiresAt = null;
    if (purchaseType === 'rent') {
      expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30);
    }

    // Додаємо книгу користувачу
    const result = await pool.query(
      `INSERT INTO user_books (user_id, book_id, purchase_type, price, expires_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id, book_id, purchase_type) 
       DO UPDATE SET expires_at = $5, purchased_at = NOW()
       RETURNING *`,
      [id, bookId, purchaseType, finalPrice, expiresAt]
    );

    res.status(201).json({
      message: 'Book added to user library',
      userBook: result.rows[0]
    });
  } catch (error) {
    console.error('Error adding book to user:', error);
    res.status(500).json({ error: 'Failed to add book to user' });
  }
}

// Видалити книгу з бібліотеки користувача
export async function removeBookFromUser(req: Request, res: Response) {
  const { id, bookId } = req.params;

  try {
    const result = await pool.query(
      'DELETE FROM user_books WHERE user_id = $1 AND book_id = $2 RETURNING *',
      [id, bookId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found in user library' });
    }

    res.json({ message: 'Book removed from user library' });
  } catch (error) {
    console.error('Error removing book from user:', error);
    res.status(500).json({ error: 'Failed to remove book' });
  }
}
