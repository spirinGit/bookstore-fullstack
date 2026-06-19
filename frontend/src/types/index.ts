export interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  first_name?: string;
  last_name?: string;
  createdAt?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  isbn?: string;
  pages?: number;
  year?: number;
  avg_rating?: number;
  rent_price: number;
  buy_price: number;
  cover_image?: string;
  pdf_url?: string;
  created_at?: string;
}

export interface UserBook {
  id: string;
  user_id: string;
  book_id: string;
  purchase_type: 'rent' | 'buy';
  price: number;
  expires_at?: string;
  purchased_at: string;
  // joined book data
  title?: string;
  author?: string;
  description?: string;
  cover_image?: string;
  pages?: number;
  year?: number;
  avg_rating?: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Pagination {
  page: number;
  limit: number;
  totalBooks: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface BooksResponse {
  books: Book[];
  pagination: Pagination;
}

export interface BookFilters {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'title' | 'author' | 'year' | 'avg_rating' | 'rent_price' | 'buy_price' | 'created_at';
  sortOrder?: 'ASC' | 'DESC';
}

export interface WishlistItem extends Book {
  wishlist_id: string;
  added_at: string;
}

export interface RatingResponse {
  rating: number | null;
}

export interface Transaction {
  id: string;
  type: 'topup' | 'purchase' | 'rental' | 'partial_payment';
  amount: number;
  description: string;
  book_title?: string;
  created_at: string;
}

export interface PaymentFormData {
  cardNumber: string;
  cvv: string;
  expiry: string;
  cardholderName: string;
}
