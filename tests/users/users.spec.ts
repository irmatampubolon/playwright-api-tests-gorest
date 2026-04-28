import { test, expect } from '@playwright/test';
import { GorestClient } from '../../utils/api-client';
import { expectStatus, expectBodyHasKeys, expectArrayResponse, uniqueEmail, uniqueName } from '../../utils/helpers';
import { newUser, invalidUserPayloads } from '../../data/test-data';

test.describe('Gorest API — Users', () => {
  let client: GorestClient;
  let createdUserId: number;

  test.beforeEach(({ request }) => {
    client = new GorestClient(request);
  });


  test.describe('GET /public/v2/users', () => {
    test('should return 200 and an array of users', async () => {
      const res  = await client.getUsers();
      const body = await expectArrayResponse(res);
      expect(body.length).toBeGreaterThan(0);
    });

    test('each user should have required fields', async () => {
      const res  = await client.getUsers();
      const body = await res.json() as Record<string, unknown>[];
      for (const user of body.slice(0, 3)) {
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email');
        expect(user).toHaveProperty('gender');
        expect(user).toHaveProperty('status');
      }
    });

    test('should support pagination via page param', async () => {
      const page1 = await (await client.getUsers(1)).json() as Record<string, unknown>[];
      const page2 = await (await client.getUsers(2)).json() as Record<string, unknown>[];
      const id1   = page1[0]?.id;
      const id2   = page2[0]?.id;
      expect(id1).not.toBe(id2);
    });

    test('should return fewer results with per_page=2', async () => {
      const res  = await client.getUsers(1, 2);
      const body = await res.json() as Record<string, unknown>[];
      expectStatus(res, 200);
      expect(body.length).toBeLessThanOrEqual(2);
    });
  });


  test.describe('POST /public/v2/users', () => {
    test('should create a user and return 201 with user object', async () => {
      const payload = newUser();
      const res     = await client.createUser(payload);
      expectStatus(res, 201);
      const body = await expectBodyHasKeys(res, ['id', 'name', 'email', 'gender', 'status']);
      expect(body.name).toBe(payload.name);
      expect(body.email).toBe(payload.email);
      expect(body.status).toBe('active');
      createdUserId = body.id;
    });

    test('should return 401 when creating a user without auth token', async () => {
      const res = await client.createUserNoAuth(newUser());
      expectStatus(res, 401);
    });

    for (const { payload, label } of invalidUserPayloads) {
      test(`should return 422 for ${label}`, async ({ request }) => {
        const c   = new GorestClient(request);
        const res = await c.createUser(payload);
        expectStatus(res, 422);
      });
    }
  });


  test.describe('GET /public/v2/users/:id', () => {
    test('should return user by valid ID', async () => {
      // Get a list of users to find a valid ID
      const listRes = await client.getUsers();
      expectStatus(listRes, 200);
      const users = await listRes.json();
      expect(users.length).toBeGreaterThan(0);
      const userId = users[0].id;

      const res = await client.getUserById(userId);
      expectStatus(res, 200);
      const body = await res.json();
      expect(body.id).toBe(userId);
      expect(body).toHaveProperty('name');
      expect(body).toHaveProperty('email');
    });

    test('should return 404 for non-existent user ID', async () => {
      const res = await client.getUserById(999999999);
      expectStatus(res, 404);
    });
  });


  test.describe('PUT /public/v2/users/:id', () => {
    test('should update user name and return updated object', async () => {
      const created     = await (await client.createUser(newUser())).json();
      const updatedName = `Updated ${uniqueName()}`;

      const res  = await client.updateUser(created.id, { name: updatedName });
      expectStatus(res, 200);
      const body = await res.json();
      expect(body.name).toBe(updatedName);

      await client.deleteUser(created.id);
    });

    test('should update user status from active to inactive', async () => {
      const created = await (await client.createUser(newUser())).json();

      const res  = await client.updateUser(created.id, { status: 'inactive' });
      expectStatus(res, 200);
      const body = await res.json();
      expect(body.status).toBe('inactive');

      await client.deleteUser(created.id);
    });

    test('should return 422 when updating with invalid status', async () => {
      const created = await (await client.createUser(newUser())).json();
      const res     = await client.updateUser(created.id, { status: 'unknown_status' });
      expectStatus(res, 422);
      await client.deleteUser(created.id);
    });

    test('should return 404 when updating non-existent user', async () => {
      const res = await client.updateUser(999999999, { name: 'Ghost' });
      expectStatus(res, 404);
    });
  });


  test.describe('DELETE /public/v2/users/:id', () => {
    test('should delete a user and return 204', async () => {
      const created = await (await client.createUser(newUser())).json();
      const res     = await client.deleteUser(created.id);
      expectStatus(res, 204);
    });

    test('should return 404 when fetching deleted user', async () => {
      const created = await (await client.createUser(newUser())).json();
      await client.deleteUser(created.id);

      const res = await client.getUserById(created.id);
      expectStatus(res, 404);
    });

    test('should return 404 when deleting non-existent user', async () => {
      const res = await client.deleteUser(999999999);
      expectStatus(res, 404);
    });
  });
});
