import { APIRequestContext } from '@playwright/test';
import { Auth } from '../../api/services/Auth';
import { BooksService } from '../../api/services/books';
import { UsersService } from '../../api/services/users';
import { ReservationsService } from '../../api/services/reservations';
import { request } from '@playwright/test';
import {BASE_URL} from '../../api/config'
import { UserRequest } from '../models/user';

export class User {
  private constructor(
    private context: APIRequestContext,
    public auth: Auth,
    public books: BooksService,
    public users: UsersService,
    public reservations: ReservationsService,
  ) {}

  async dispose(): Promise<void> {
    await this.context.dispose();
  }

  static async registerAndLogin(user: UserRequest) {
    const tempContext = await request.newContext({ baseURL: BASE_URL });
    const auth = new Auth(tempContext);
    await auth.register(user);
    const token = await auth.login(user);
    await tempContext.dispose();

    const context = await request.newContext({
      baseURL: BASE_URL,
      extraHTTPHeaders: { Authorization: `Bearer ${token}` }
    });

    return new User(
      context,
      new Auth(context),
      new BooksService(context),
      new UsersService(context),
      new ReservationsService(context)
    );
  }
}

