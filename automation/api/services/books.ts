import { ApiClient } from "../client";
import { BASE_URL } from "../config";
import { BookRequest, BookResponce } from "../models/books";

export class BooksService extends ApiClient {
  // Public endpoints (no auth required)
  readonly getAllBooksEndpoint: string = `${BASE_URL}/books`;
  readonly getBookEndpoint = (id: string) => `${BASE_URL}/books/${id}`;
  
  // Admin-only endpoints
  readonly addBookEndpoint: string = `${BASE_URL}/books`;
  readonly updateBookEndpoint = (id: string) => `${BASE_URL}/books/${id}`;
  readonly deleteBookEndpoint = (id: string) => `${BASE_URL}/books/${id}`;

  // ===== Public Methods =====
  
  async getAllBooks(): Promise<BookResponce[]> {
    const resp = await this.request.get(this.getAllBooksEndpoint);
    return (await resp.json()) as BookResponce[];
  }

  async getBook(id: string): Promise<BookResponce> {
    const resp = await this.request.get(this.getBookEndpoint(id));
    return (await resp.json()) as BookResponce;
  }

  // ===== Admin-Only Methods =====
  
  async addBook(book: BookRequest) {
    const resp = await this.request.post(this.addBookEndpoint, { data: book });
    return resp;
  }

  async updateBook(id: string, book: Partial<BookRequest>) {
    const resp = await this.request.put(this.updateBookEndpoint(id), { data: book });
    return resp;
  }

  async deleteBook(id: string) {
    const resp = await this.request.delete(this.deleteBookEndpoint(id));
    return resp;
  }
}
