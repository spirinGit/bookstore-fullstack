import { APIRequestContext } from '@playwright/test';
import { Auth } from '../../api/services/Auth';
import { BooksService } from '../../api/services/books';
import { UsersService } from '../../api/services/users';
import { ReservationsService } from '../../api/services/reservations';
import { request } from '@playwright/test';
import {BASE_URL} from '../../api/config'


export class Admin {
  private constructor(
    private context: APIRequestContext,
    public auth: Auth,
    public books: BooksService,
    public users: UsersService,
    public reservations: ReservationsService
  ) {}

  async dispose(): Promise<void> {
    await this.context.dispose();
  }

  static async create(email: string, password: string): Promise<Admin> {
    // tempr context for login
    const tempContext = await request.newContext({ baseURL: BASE_URL });
    const tempAuth = new Auth(tempContext);
    const token = await tempAuth.login({ email, password });
    await tempContext.dispose();

    // create final context
    const context = await request.newContext({
      baseURL: BASE_URL,
      extraHTTPHeaders: { Authorization: `Bearer ${token}` }
    });

    return new Admin(
      context,
      new Auth(context),
      new BooksService(context),
      new UsersService(context),
      new ReservationsService(context)
    );
  }
}
