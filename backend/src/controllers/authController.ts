import { Request, Response } from 'express';
import { pool } from '../db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

const JWT_SECRET = process.env.JWT_SECRET || 'change-me';

export async function register(req: Request, res: Response) {
  const { email, password, role, first_name, last_name, gender, age } = req.body as {
    email: string;
    password: string;
    role?: string;
    first_name?: string;
    last_name?: string;
    gender?: string;
    age?: number;
  };
  if (!email || !password) return res.status(400).json({ error: 'email and password required' });
  const existing = await pool.query('SELECT id FROM users WHERE email=$1', [email]);
  if ((existing?.rowCount ?? 0) > 0) return res.status(409).json({ error: 'email exists' });
  const hash = await bcrypt.hash(password, 10);
  const id = uuidv4();
  await pool.query(
    'INSERT INTO users(id, email, password_hash, role, first_name, last_name, gender, age) VALUES($1,$2,$3,$4,$5,$6,$7,$8)',
    [id, email, hash, role || 'user', first_name || null, last_name || null, gender || null, age || null]
  );
  const token = jwt.sign({ userId: id, role: role || 'user' }, JWT_SECRET, { expiresIn: '1h' });
  res.status(201).json({ 
    user: { id, email, role: role || 'user', first_name, last_name },
    token 
  });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };
  const r = await pool.query('SELECT id, email, password_hash, role, first_name, last_name FROM users WHERE email=$1', [email]);
  if (r.rowCount === 0) return res.status(401).json({ error: 'invalid credentials' });
  const user = r.rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: 'invalid credentials' });
  const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ 
    user: { id: user.id, email: user.email, role: user.role, first_name: user.first_name, last_name: user.last_name },
    token 
  });
}

// Отримати свій профіль
export async function getProfile(req: Request, res: Response) {
  const userId = req.auth?.userId;

  try {
    const result = await pool.query(
      'SELECT id, email, first_name, last_name, gender, age, role, balance, created_at FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
}

// Оновити свій профіль
export async function updateProfile(req: Request, res: Response) {
  const userId = req.auth?.userId;
  const { email, first_name, last_name, gender, age, current_password, new_password } = req.body;

  try {
    // Якщо міняємо пароль - перевіряємо поточний
    if (new_password) {
      if (!current_password) {
        return res.status(400).json({ error: 'Current password is required to change password' });
      }

      const userResult = await pool.query('SELECT password_hash FROM users WHERE id = $1', [userId]);
      const user = userResult.rows[0];
      
      const isPasswordValid = await bcrypt.compare(current_password, user.password_hash);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Current password is incorrect' });
      }

      const hashedPassword = await bcrypt.hash(new_password, 10);
      await pool.query(
        'UPDATE users SET password_hash = $1 WHERE id = $2',
        [hashedPassword, userId]
      );
    }

    // Оновлюємо інші дані
    const result = await pool.query(
      `UPDATE users 
       SET email = $1, first_name = $2, last_name = $3, gender = $4, age = $5
       WHERE id = $6
       RETURNING id, email, first_name, last_name, gender, age, role, balance, created_at`,
      [email, first_name, last_name, gender, age, userId]
    );

    res.json(result.rows[0]);
  } catch (error: any) {
    console.error('Error updating profile:', error);
    
    // Перевірка на дублікат email
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    
    res.status(500).json({ error: 'Failed to update profile' });
  }
}
