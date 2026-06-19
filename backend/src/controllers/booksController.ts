import { Request, Response } from 'express';
import { pool } from '../db';
import { v4 as uuidv4 } from 'uuid';

export async function listBooks(req: Request, res: Response) {
  // Query params для пагінації, пошуку та сортування
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 12;
  const search = (req.query.search as string) || '';
  const sortBy = (req.query.sortBy as string) || 'created_at';
  const sortOrder = (req.query.sortOrder as string) || 'DESC';
  
  const offset = (page - 1) * limit;
  
  // Валідація sortBy (щоб уникнути SQL injection)
  const allowedSortFields = ['title', 'author', 'year', 'avg_rating', 'rent_price', 'buy_price', 'created_at'];
  const validSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
  const validSortOrder = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
  
  // SQL для пошуку
  let whereClause = '';
  let queryParams: any[] = [];
  let paramIndex = 1;
  
  if (search) {
    whereClause = `WHERE (title ILIKE $${paramIndex} OR author ILIKE $${paramIndex} OR description ILIKE $${paramIndex})`;
    queryParams.push(`%${search}%`);
    paramIndex++;
  }
  
  // Отримуємо загальну кількість книг (для пагінації)
  const countQuery = `SELECT COUNT(*) FROM books ${whereClause}`;
  const countResult = await pool.query(countQuery, queryParams);
  const totalBooks = parseInt(countResult.rows[0].count);
  const totalPages = Math.ceil(totalBooks / limit);
  
  // Отримуємо книги з пагінацією та сортуванням
  const booksQuery = `
    SELECT id, title, description, author, pages, year, copies, avg_rating, rent_price, buy_price, cover_image, pdf_url, created_at 
    FROM books 
    ${whereClause}
    ORDER BY ${validSortBy} ${validSortOrder}
    LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
  `;
  queryParams.push(limit, offset);
  
  const booksResult = await pool.query(booksQuery, queryParams);
  
  res.json({
    books: booksResult.rows,
    pagination: {
      page,
      limit,
      totalBooks,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  });
}

export async function getBook(req: Request, res: Response) {
  const r = await pool.query(
    'SELECT id, title, description, author, pages, year, copies, avg_rating, rent_price, buy_price, cover_image, pdf_url, created_at FROM books WHERE id=$1',
    [req.params.id]
  );
  if (r.rowCount === 0) return res.status(404).json({ error: 'Not found' });
  res.json(r.rows[0]);
}

export async function addBook(req: Request, res: Response) {
  const { title, description, author, pages, year, copies, avg_rating, rent_price, buy_price, cover_image } = req.body as {
    title: string;
    description?: string;
    author?: string;
    pages?: number;
    year?: number;
    copies?: number;
    avg_rating?: number;
    rent_price?: number;
    buy_price?: number;
    cover_image?: string;
  };
  if (!title) return res.status(400).json({ error: 'title required' });
  const id = uuidv4();
  await pool.query(
    'INSERT INTO books(id, title, description, author, pages, year, copies, avg_rating, rent_price, buy_price, cover_image) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)',
    [id, title, description || null, author || null, pages || null, year || null, copies || 1, avg_rating || 0, rent_price || 2.99, buy_price || 9.99, cover_image || null]
  );
  const r = await pool.query('SELECT * FROM books WHERE id=$1', [id]);
  res.status(201).json(r.rows[0]);
}

export async function updateBook(req: Request, res: Response) {
  const { title, description, author, pages, year, copies, avg_rating, rent_price, buy_price, cover_image } = req.body as {
    title?: string;
    description?: string;
    author?: string;
    pages?: number;
    year?: number;
    copies?: number;
    avg_rating?: number;
    rent_price?: number;
    buy_price?: number;
    cover_image?: string;
  };
  
  const fields: string[] = [];
  const values: any[] = [];
  let idx = 1;
  
  if (title !== undefined) {
    fields.push(`title=$${idx++}`);
    values.push(title);
  }
  if (description !== undefined) {
    fields.push(`description=$${idx++}`);
    values.push(description);
  }
  if (author !== undefined) {
    fields.push(`author=$${idx++}`);
    values.push(author);
  }
  if (pages !== undefined) {
    fields.push(`pages=$${idx++}`);
    values.push(pages);
  }
  if (year !== undefined) {
    fields.push(`year=$${idx++}`);
    values.push(year);
  }
  if (copies !== undefined) {
    fields.push(`copies=$${idx++}`);
    values.push(copies);
  }
  if (avg_rating !== undefined) {
    fields.push(`avg_rating=$${idx++}`);
    values.push(avg_rating);
  }
  if (rent_price !== undefined) {
    fields.push(`rent_price=$${idx++}`);
    values.push(rent_price);
  }
  if (buy_price !== undefined) {
    fields.push(`buy_price=$${idx++}`);
    values.push(buy_price);
  }
  if (cover_image !== undefined) {
    fields.push(`cover_image=$${idx++}`);
    values.push(cover_image);
  }
  
  if (fields.length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }
  
  values.push(req.params.id);
  const query = `UPDATE books SET ${fields.join(', ')} WHERE id=$${idx} RETURNING *`;
  
  const r = await pool.query(query, values);
  if (r.rowCount === 0) return res.status(404).json({ error: 'Not found' });
  res.json(r.rows[0]);
}

export async function deleteBook(req: Request, res: Response) {
  const r = await pool.query('DELETE FROM books WHERE id=$1 RETURNING id', [req.params.id]);
  if (r.rowCount === 0) return res.status(404).json({ error: 'Not found' });
  res.status(204).end();
}
