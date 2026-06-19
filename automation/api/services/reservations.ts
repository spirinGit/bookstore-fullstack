import { ApiClient } from "../client";
import { BASE_URL } from "../config";
import {
  ReservationRequest,
  ReservationResponse,
  ReservationWithDetails,
  UserWithReservations
} from "../models/reservations";

export class ReservationsService extends ApiClient {
  // User/Admin endpoints
  readonly reserveBookEndpoint = (bookId: string) => `${BASE_URL}/reservations/books/${bookId}/reserve`;
  readonly myReservationsEndpoint: string = `${BASE_URL}/reservations/my`;
  
  // Admin-only endpoints
  readonly allReservationsEndpoint: string = `${BASE_URL}/reservations`;
  readonly usersWithReservationsEndpoint: string = `${BASE_URL}/reservations/users`;

  // ===== User/Admin Methods =====
  
  async reserveBook(bookId: string, reservation: ReservationRequest): Promise<ReservationResponse> {
    const resp = await this.request.post(this.reserveBookEndpoint(bookId), { data: reservation });
    return (await resp.json()) as ReservationResponse;
  }

  async getMyReservations(): Promise<ReservationWithDetails[]> {
    const resp = await this.request.get(this.myReservationsEndpoint);
    return (await resp.json()) as ReservationWithDetails[];
  }

  // ===== Admin-Only Methods =====
  
  async getAllReservations(): Promise<ReservationWithDetails[]> {
    const resp = await this.request.get(this.allReservationsEndpoint);
    return (await resp.json()) as ReservationWithDetails[];
  }

  async getUsersWithReservations(): Promise<UserWithReservations[]> {
    const resp = await this.request.get(this.usersWithReservationsEndpoint);
    return (await resp.json()) as UserWithReservations[];
  }
}
