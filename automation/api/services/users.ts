import { ApiClient } from "../client";
import { BASE_URL } from "../config";
import { UserRsponce } from "../models/user";

export class UsersService extends ApiClient {
  // Admin-only endpoints
  readonly getAllUsersEndpoint: string = `${BASE_URL}/users`;

  // ===== Admin-Only Methods =====
  
  async getAllUsers(): Promise<UserRsponce[]> {
    const resp = await this.request.get(this.getAllUsersEndpoint);
    return (await resp.json()) as UserRsponce[];
  }
}
