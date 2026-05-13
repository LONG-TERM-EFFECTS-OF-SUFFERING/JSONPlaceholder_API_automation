import type { APIRequestContext, APIResponse } from '@playwright/test';
import { testConfig } from '../config/environment';

type QueryParams = Record<string, string | number | boolean>;

export class JsonPlaceholderClient {
  readonly baseURL = testConfig.baseURL;

  constructor(private readonly request: APIRequestContext) {}

  async get(path: string, params?: QueryParams): Promise<APIResponse> {
    return this.request.get(path, {
      params,
      headers: testConfig.defaultHeaders
    });
  }

  async post(path: string, data: unknown): Promise<APIResponse> {
    return this.request.post(path, {
      data,
      headers: testConfig.defaultHeaders
    });
  }

  async put(path: string, data: unknown): Promise<APIResponse> {
    return this.request.put(path, {
      data,
      headers: testConfig.defaultHeaders
    });
  }
}
