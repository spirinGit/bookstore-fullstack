import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb } from './db';
import authRoutes from './routes/auth';
import booksRoutes from './routes/books';
import reservationsRoutes from './routes/reservations';
import usersRoutes from './routes/users';
import userBooksRoutes from './routes/userBooks';
import ratingsRoutes from './routes/ratings';
import wishlistRoutes from './routes/wishlist';
import walletRoutes from './routes/wallet';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/books', booksRoutes);
app.use('/reservations', reservationsRoutes);
app.use('/users', usersRoutes);
app.use('/user-books', userBooksRoutes);
app.use('/ratings', ratingsRoutes);
app.use('/wishlist', wishlistRoutes);
app.use('/wallet', walletRoutes);

const port = process.env.PORT || 4000;

initDb()
  .then(() => {
    app.listen(port, () => console.log(`Backend listening on ${port}`));
  })
  .catch(err => {
    console.error('DB init failed', err);
    process.exit(1);
  });

export default app;
