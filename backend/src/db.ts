import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: process.cwd() + '/.env' });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is not set in .env');

export const pool = new Pool({ connectionString });

export async function initDb() {
  // Create tables if not exist
  await pool.query(`
    CREATE EXTENSION IF NOT EXISTS pgcrypto;
  `).catch(()=>{});

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL,
      first_name TEXT,
      last_name TEXT,
      gender TEXT,
      age INTEGER,
      created_at TIMESTAMP DEFAULT now()
    );
  `);

  // Remove old username column and constraints (migrating from username-based to email-only)
  await pool.query(`ALTER TABLE users DROP CONSTRAINT IF EXISTS users_username_key;`).catch(()=>{});
  await pool.query(`DROP INDEX IF EXISTS users_username_key;`).catch(()=>{});
  await pool.query(`ALTER TABLE users DROP COLUMN IF EXISTS username;`).catch(()=>{});

  await pool.query(`
    CREATE TABLE IF NOT EXISTS books (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      description TEXT,
      author TEXT,
      pages INTEGER,
      year INTEGER,
      copies INTEGER DEFAULT 1,
      avg_rating NUMERIC(3,2) DEFAULT 0,
      rent_price NUMERIC(10,2) DEFAULT 2.99,
      buy_price NUMERIC(10,2) DEFAULT 9.99,
      cover_image TEXT,
      pdf_url TEXT,
      created_at TIMESTAMP DEFAULT now()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS reservations (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      book_id UUID REFERENCES books(id) ON DELETE CASCADE,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      status TEXT DEFAULT 'active',
      returned BOOLEAN DEFAULT false,
      return_date TIMESTAMP,
      created_at TIMESTAMP DEFAULT now()
    );
  `);

  // New table for purchased/rented books
  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_books (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      book_id UUID REFERENCES books(id) ON DELETE CASCADE,
      purchase_type TEXT NOT NULL CHECK (purchase_type IN ('rent', 'buy')),
      price NUMERIC(10,2) NOT NULL,
      expires_at TIMESTAMP,
      purchased_at TIMESTAMP DEFAULT now(),
      UNIQUE(user_id, book_id, purchase_type)
    );
  `);

  // Table for book ratings
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ratings (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      book_id UUID REFERENCES books(id) ON DELETE CASCADE,
      rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
      created_at TIMESTAMP DEFAULT now(),
      updated_at TIMESTAMP DEFAULT now(),
      UNIQUE(user_id, book_id)
    );
  `);

  // Table for wishlist
  await pool.query(`
    CREATE TABLE IF NOT EXISTS wishlist (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      book_id UUID REFERENCES books(id) ON DELETE CASCADE,
      created_at TIMESTAMP DEFAULT now(),
      UNIQUE(user_id, book_id)
    );
  `);

  // Table for transactions (balance history)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS transactions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      type TEXT NOT NULL CHECK (type IN ('topup', 'purchase', 'rental', 'partial_payment')),
      amount NUMERIC(10,2) NOT NULL,
      description TEXT,
      book_id UUID REFERENCES books(id) ON DELETE SET NULL,
      created_at TIMESTAMP DEFAULT now()
    );
  `);

  // In case we're upgrading an existing DB, ensure new columns exist
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS first_name TEXT;`).catch(()=>{});
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS last_name TEXT;`).catch(()=>{});
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT now();`).catch(()=>{});
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS balance NUMERIC(10,2) DEFAULT 0.00;`).catch(()=>{});
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS gender TEXT;`).catch(()=>{});
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS age INTEGER;`).catch(()=>{});

  // Ensure email column exists for older DBs and add unique index if needed
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS email TEXT;`).catch(()=>{});
  await pool.query(`CREATE UNIQUE INDEX IF NOT EXISTS users_email_idx ON users(email);`).catch(()=>{});

  await pool.query(`ALTER TABLE reservations ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active';`).catch(()=>{});
  await pool.query(`ALTER TABLE reservations ADD COLUMN IF NOT EXISTS returned BOOLEAN DEFAULT false;`).catch(()=>{});
  await pool.query(`ALTER TABLE reservations ADD COLUMN IF NOT EXISTS return_date TIMESTAMP;`).catch(()=>{});

  // Ensure books table has all columns
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS description TEXT;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS author TEXT;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS pages INTEGER;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS year INTEGER;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS copies INTEGER DEFAULT 1;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS avg_rating NUMERIC(3,2) DEFAULT 0;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS rent_price NUMERIC(10,2) DEFAULT 2.99;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS buy_price NUMERIC(10,2) DEFAULT 9.99;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS cover_image TEXT;`).catch(()=>{});
  await pool.query(`ALTER TABLE books ADD COLUMN IF NOT EXISTS pdf_url TEXT;`).catch(()=>{});
}
