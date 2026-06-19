export type ReservationRequest = {
  start_date: string;
  end_date: string;
};

export type ReservationResponse = {
  id: string;
  user_id: string;
  book_id: string;
  start_date: string;
  end_date: string;
  status?: string;
  returned?: boolean;
  return_date?: string;
  created_at?: string;
};

export type ReservationWithDetails = ReservationResponse & {
  title?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  gender?: string;
  age?: number;
};

export type UserWithReservations = {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  gender?: string;
  age?: number;
  reservations: Array<{
    reservation_id: string;
    book_id: string;
    book_title: string;
    start_date: string;
    end_date: string;
    status?: string;
    returned?: boolean;
    return_date?: string;
  }>;
};
