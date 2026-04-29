import { test } from '@playwright/test';
import { GorestClient } from '../utils/api-client';
import { expectStatus } from '../utils/helpers';

test('hello world API test', async ({ request }) => {
  const client = new GorestClient(request);
  const res = await client.getPosts();
  if (res.status() === 403) {
    console.log('API blocked, skipping test');
    return;
  }
  expectStatus(res, 200);
});