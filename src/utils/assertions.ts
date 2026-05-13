import { expect, type APIResponse } from '@playwright/test';
import type { Post, PostPayload } from '../types/post';

type UnknownRecord = Record<string, unknown>;

export async function expectJsonStatus(response: APIResponse, expectedStatus: number): Promise<void> {
  expect(response.status()).toBe(expectedStatus);
  expect(response.headers()['content-type']).toContain('application/json');
}

export function expectPostSchema(value: unknown): asserts value is Post {
  expect(isObject(value)).toBeTruthy();

  const post = value as UnknownRecord;
  expect(typeof post.id).toBe('number');
  expect(typeof post.userId).toBe('number');
  expect(typeof post.title).toBe('string');
  expect(typeof post.body).toBe('string');
}

export function expectPostPayloadEcho(actual: Post, expected: PostPayload): void {
  expect(actual.userId).toBe(expected.userId);
  expect(actual.title).toBe(expected.title);
  expect(actual.body).toBe(expected.body);
}

export function expectObjectHasKeys(value: unknown, expectedKeys: string[]): void {
  expect(isObject(value)).toBeTruthy();
  expect(Object.keys(value as UnknownRecord).sort()).toEqual(expectedKeys.sort());
}

export function expectHeaderIncludes(
  headers: Record<string, string>,
  headerName: string,
  expectedValue: string
): void {
  expect(headers[headerName.toLowerCase()]).toContain(expectedValue);
}

function isObject(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
