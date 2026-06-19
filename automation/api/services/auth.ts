import { ApiClient } from "../client";
import { UserRsponce, UserRequest } from "../models/user";
import { BASE_URL } from "../config";
export class Auth extends ApiClient {
  readonly loginEndpoint: string = `${BASE_URL}/auth/login`;
  readonly registerEndpoint: string = `${BASE_URL}/auth/register`;

  async login(loginData :{email: string, password: string }): Promise<string> {
    const responce = await this.post(this.loginEndpoint, loginData);
    const body = await (await responce.json());
    if (body && typeof body === 'object' && 'token' in body) {
      return body.token as string;
    }
    return String(body);
  }

  async register(userData: UserRequest): Promise<UserRsponce>  {
    let responce = await this.post(this.registerEndpoint, userData);
    return (await responce.json()) as UserRsponce;
  }

}