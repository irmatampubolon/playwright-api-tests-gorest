// filepath: tests/hello.spec.ts
import { test } from '@playwright/test';
import { GorestClient } from '../utils/api-client';
import { expectStatus } from '../utils/helpers';

test('hello world API test', async ({ request }) => {
  const client = new GorestClient(request);
  const res = await client.getPosts();
  expectStatus(res, 200);
});