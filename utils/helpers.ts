import { APIResponse, expect } from '@playwright/test';

export function expectStatus(res: APIResponse, status: number) {
  expect(res.status(), `Expected ${status}, got ${res.status()}`).toBe(status);
}

export async function expectBodyHasKeys(res: APIResponse, keys: string[]) {
  const body = await res.json();
  for (const key of keys) {
    expect(body, `Missing key: "${key}"`).toHaveProperty(key);
  }
  return body;
}

export async function expectArrayResponse(res: APIResponse) {
  expectStatus(res, 200);
  const body = await res.json();
  expect(Array.isArray(body)).toBe(true);
  return body as object[];
}

/**
 * Generate a unique email to avoid Gorest duplicate-email errors.
 * Gorest rejects duplicate emails even across test runs.
 */
export function uniqueEmail(): string {
  const ts = Date.now();
  const id = Math.random().toString(36).substring(2, 7);
  return `irma.test.${ts}.${id}@example.com`;
}

export function uniqueName(): string {
  const id = Math.random().toString(36).substring(2, 7);
  return `Test User ${id}`;
}
