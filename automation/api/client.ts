import { APIRequestContext, APIResponse } from "@playwright/test";

export class ApiClient {
  constructor(protected request: APIRequestContext) {}

  protected get(url: string): Promise<APIResponse> {
    return this.request.get(url);
  }

  protected post(url: string, data?: Object ): Promise<APIResponse> {
    return this.request.post(url, {
      data: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    });
  }

  protected put(url: string, data?: Object): Promise<APIResponse> {
    return this.request.put(url, {
      data: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    });
  }

  protected del(url: string, data?: Object): Promise<APIResponse> {
    return this.request.delete(url, {
      data: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    });
  }


}