// Скрипт для створення адміністратора
import { pool } from './src/db';
import bcrypt from 'bcryptjs';

const ADMIN_EMAIL = 'admin@bookstore.com';
const ADMIN_PASSWORD = 'admin123';

async function createAdmin() {
  try {
    console.log('👤 Створення адміністратора...');
    
    // Перевіряємо, чи вже існує адмін
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [ADMIN_EMAIL]);
    
    if (existing.rows.length > 0) {
      console.log('⚠️  Адміністратор вже існує!');
      console.log(`📧 Email: ${ADMIN_EMAIL}`);
      console.log(`🔑 Password: ${ADMIN_PASSWORD}`);
      await pool.end();
      process.exit(0);
    }
    
    // Створюємо хеш пароля
    const password_hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    
    // Створюємо адміна
    await pool.query(
      `INSERT INTO users (email, password_hash, role, first_name, last_name, gender, age) 
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [ADMIN_EMAIL, password_hash, 'admin', 'Admin', 'User', 'other', 30]
    );
    
    console.log('✅ Адміністратор успішно створений!');
    console.log('');
    console.log('📋 Креденшали для входу:');
    console.log(`   📧 Email: ${ADMIN_EMAIL}`);
    console.log(`   🔑 Password: ${ADMIN_PASSWORD}`);
    console.log('');
    
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Помилка:', error);
    await pool.end();
    process.exit(1);
  }
}

createAdmin();
