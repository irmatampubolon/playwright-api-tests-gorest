import { test, expect } from '@playwright/test';
import { GorestClient } from '../../utils/api-client';
import { expectStatus, expectBodyHasKeys, expectArrayResponse } from '../../utils/helpers';
import { newUser, newPost } from '../../data/test-data';

test.describe('Gorest API — Posts', () => {
  let client: GorestClient;
  let testUserId: number;

  test.beforeAll(async ({ request }) => {
    // Create a shared user for post tests
    client = new GorestClient(request);
    const res  = await client.createUser(newUser());
    const body = await res.json();
    testUserId = body.id;
  });

  test.afterAll(async ({ request }) => {
    // Clean up the shared user (posts are cascade deleted)
    const c = new GorestClient(request);
    await c.deleteUser(testUserId);
  });

  test.beforeEach(({ request }) => {
    client = new GorestClient(request);
  });


  test.describe('GET /public/v2/posts', () => {
    test('should return 200 and a list of posts', async () => {
      const res  = await client.getPosts();
      const body = await expectArrayResponse(res);
      expect(body.length).toBeGreaterThan(0);
    });

    test('each post should have required fields', async () => {
      const res  = await client.getPosts();
      const body = await res.json() as Record<string, unknown>[];
      for (const post of body.slice(0, 3)) {
        expect(post).toHaveProperty('id');
        expect(post).toHaveProperty('user_id');
        expect(post).toHaveProperty('title');
        expect(post).toHaveProperty('body');
      }
    });
  });


  test.describe('POST /public/v2/posts', () => {
    test('should create a post and return 201', async () => {
      const payload = newPost(testUserId);
      const res     = await client.createPost(payload);
      expectStatus(res, 201);
      const body = await expectBodyHasKeys(res, ['id', 'user_id', 'title', 'body']);
      expect(body.title).toBe(payload.title);
      expect(body.user_id).toBe(testUserId);
      // Cleanup
      await client.deletePost(body.id);
    });

    test('should return 401 without auth token', async ({ request }) => {
      const c   = new GorestClient(request);
      // Temporarily override to no-auth by using createUserNoAuth pattern
      const res = await request.post('https://gorest.co.in/public/v2/posts', {
        headers: { 'Content-Type': 'application/json' },
        data: newPost(testUserId),
      });
      expectStatus(res, 401);
    });

    test('should return 422 when post has no title', async () => {
      const res = await client.createPost({ user_id: testUserId, body: 'No title here' });
      expectStatus(res, 422);
    });

    test('should return 422 when post has no body', async () => {
      const res = await client.createPost({ user_id: testUserId, title: 'No body here' });
      expectStatus(res, 422);
    });
  });


  test.describe('GET /public/v2/posts/:id', () => {
    test('should return post by valid ID', async () => {
      // Get a list of posts to find a valid ID
      const listRes = await client.getPosts();
      expectStatus(listRes, 200);
      const posts = await listRes.json();
      expect(posts.length).toBeGreaterThan(0);
      const postId = posts[0].id;

      const res = await client.getPostById(postId);
      expectStatus(res, 200);
      const body = await res.json();
      expect(body.id).toBe(postId);
      expect(body).toHaveProperty('title');
      expect(body).toHaveProperty('body');
    });

    test('should return 404 for non-existent post ID', async () => {
      const res = await client.getPostById(999999999);
      expectStatus(res, 404);
    });
  });


  test.describe('DELETE /public/v2/posts/:id', () => {
    test('should delete a post and return 204', async () => {
      const created = await (await client.createPost(newPost(testUserId))).json();
      const res     = await client.deletePost(created.id);
      expectStatus(res, 204);
    });

    test('should return 404 when fetching deleted post', async () => {
      const created = await (await client.createPost(newPost(testUserId))).json();
      await client.deletePost(created.id);
      const res = await client.getPostById(created.id);
      expectStatus(res, 404);
    });

    test('should return 404 for non-existent post ID', async () => {
      const res = await client.deletePost(999999999);
      expectStatus(res, 404);
    });
  });
});
