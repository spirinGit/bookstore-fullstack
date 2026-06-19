import { Request, Response } from 'express';
import { pool } from '../db';
import { v4 as uuidv4 } from 'uuid';

export async function reserveBook(req: Request, res: Response) {
  const bookId = req.params.id;
  const { start_date, end_date } = req.body as { start_date: string; end_date: string };
  if (!start_date || !end_date) return res.status(400).json({ error: 'start_date and end_date required' });
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Not authenticated' });

  // check book exists and get copies
  const br = await pool.query('SELECT id, copies FROM books WHERE id=$1', [bookId]);
  if (br.rowCount === 0) return res.status(404).json({ error: 'Book not found' });
  const copies = (br.rows[0].copies as number) || 1;

  // count overlapping reservations for the period
  const or = await pool.query(
    `SELECT COUNT(*)::int AS cnt FROM reservations WHERE book_id=$1 AND NOT (end_date < $2 OR start_date > $3)`,
    [bookId, start_date, end_date]
  );
  const overlapping = (or.rows?.[0]?.cnt as number) || 0;
  if (overlapping >= copies) return res.status(409).json({ error: 'No available copies for that period' });

  const id = uuidv4();
  await pool.query('INSERT INTO reservations(id, user_id, book_id, start_date, end_date) VALUES($1,$2,$3,$4,$5)', [
    id,
    userId,
    bookId,
    start_date,
    end_date,
  ]);
  res.status(201).json({ id, user_id: userId, book_id: bookId, start_date, end_date });
}

export async function listReservations(req: Request, res: Response) {
  // admin: list all
  const r = await pool.query(
    `SELECT r.id, r.start_date, r.end_date, r.created_at, b.id as book_id, b.title, u.id as user_id, u.email
     , r.status, r.returned, r.return_date, u.first_name, u.last_name, u.gender, u.age
     FROM reservations r
     JOIN books b ON b.id = r.book_id
     JOIN users u ON u.id = r.user_id
     ORDER BY r.created_at DESC`
  );
  res.json(r.rows);
}

export async function myReservations(req: Request, res: Response) {
  const userId = req.auth?.userId;
  if (!userId) return res.status(401).json({ error: 'Not authenticated' });
  const r = await pool.query(
    `SELECT r.id, r.start_date, r.end_date, r.created_at, r.status, r.returned, r.return_date, b.id as book_id, b.title
     FROM reservations r
     JOIN books b ON b.id = r.book_id
     WHERE r.user_id=$1
     ORDER BY r.created_at DESC`,
    [userId]
  );
  res.json(r.rows);
}

export async function usersWithReservations(req: Request, res: Response) {
  const r = await pool.query(
    `SELECT u.id, u.email, u.first_name, u.last_name, u.gender, u.age,
      COALESCE(json_agg(json_build_object('reservation_id', r.id, 'book_id', b.id, 'book_title', b.title, 'start_date', r.start_date, 'end_date', r.end_date, 'status', r.status, 'returned', r.returned, 'return_date', r.return_date)) FILTER (WHERE r.id IS NOT NULL), '[]') as reservations
     FROM users u
     LEFT JOIN reservations r ON r.user_id = u.id
     LEFT JOIN books b ON b.id = r.book_id
     GROUP BY u.id, u.email, u.first_name, u.last_name, u.gender, u.age`
  );
  res.json(r.rows);
}
