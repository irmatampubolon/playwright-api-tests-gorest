import { test, expect } from '@playwright/test';
import { GorestClient } from '../../utils/api-client';
import { expectStatus, expectBodyHasKeys, expectArrayResponse } from '../../utils/helpers';
import { newUser, newTodo } from '../../data/test-data';

test.describe('Gorest API — Todos', () => {
  let client: GorestClient;
  let testUserId: number;

  test.beforeAll(async ({ request }) => {
    client = new GorestClient(request);
    const res  = await client.createUser(newUser());
    const body = await res.json();
    testUserId = body.id;
  });

  test.afterAll(async ({ request }) => {
    const c = new GorestClient(request);
    await c.deleteUser(testUserId);
  });

  test.beforeEach(({ request }) => {
    client = new GorestClient(request);
  });


  test.describe('GET /public/v2/todos', () => {
    test('should return 200 and a list of todos', async () => {
      const res  = await client.getTodos();
      const body = await expectArrayResponse(res);
      expect(body.length).toBeGreaterThan(0);
    });

    test('each todo should have required fields', async () => {
      const res  = await client.getTodos();
      const body = await res.json() as Record<string, unknown>[];
      for (const todo of body.slice(0, 3)) {
        expect(todo).toHaveProperty('id');
        expect(todo).toHaveProperty('user_id');
        expect(todo).toHaveProperty('title');
        expect(todo).toHaveProperty('status');
        expect(todo).toHaveProperty('due_on');
      }
    });

    test('todo status should be either pending or completed', async () => {
      const res  = await client.getTodos();
      const body = await res.json() as Record<string, unknown>[];
      for (const todo of body.slice(0, 5)) {
        expect(['pending', 'completed']).toContain(todo.status);
      }
    });
  });


  test.describe('POST /public/v2/todos', () => {
    test('should create a todo and return 201', async () => {
      const payload = newTodo(testUserId);
      const res     = await client.createTodo(payload);
      expectStatus(res, 201);
      const body = await expectBodyHasKeys(res, ['id', 'user_id', 'title', 'status', 'due_on']);
      expect(body.title).toBe(payload.title);
      expect(body.status).toBe('pending');
      expect(body.user_id).toBe(testUserId);
      await client.deleteTodo(body.id);
    });

    test('should return 422 when title is missing', async () => {
      const res = await client.createTodo({ user_id: testUserId, status: 'pending', due_on: '2025-12-31T00:00:00.000+05:30' });
      expectStatus(res, 422);
    });

    test('should return 422 when status is invalid', async () => {
      const res = await client.createTodo({ ...newTodo(testUserId), status: 'in-progress' });
      expectStatus(res, 422);
    });

    test('should return 401 without auth token', async ({ request }) => {
      const res = await request.post('https://gorest.co.in/public/v2/todos', {
        headers: { 'Content-Type': 'application/json' },
        data: newTodo(testUserId),
      });
      expectStatus(res, 401);
    });
  });


  test.describe('PUT /public/v2/todos/:id', () => {
    test('should update todo status to completed', async () => {
      const created = await (await client.createTodo(newTodo(testUserId))).json();

      const res  = await client.updateTodo(created.id, { status: 'completed' });
      expectStatus(res, 200);
      const body = await res.json();
      expect(body.status).toBe('completed');
      await client.deleteTodo(created.id);
    });

    test('should update todo title', async () => {
      const created      = await (await client.createTodo(newTodo(testUserId))).json();
      const updatedTitle = 'Updated Todo Title';

      const res  = await client.updateTodo(created.id, { title: updatedTitle });
      expectStatus(res, 200);
      const body = await res.json();
      expect(body.title).toBe(updatedTitle);
      await client.deleteTodo(created.id);
    });

    test('should return 404 for non-existent todo ID', async () => {
      const res = await client.updateTodo(999999999, { status: 'completed' });
      expectStatus(res, 404);
    });
  });


  test.describe('DELETE /public/v2/todos/:id', () => {
    test('should delete a todo and return 204', async () => {
      const created = await (await client.createTodo(newTodo(testUserId))).json();
      const res     = await client.deleteTodo(created.id);
      expectStatus(res, 204);
    });

    test('should return 404 for already deleted todo', async () => {
      const created = await (await client.createTodo(newTodo(testUserId))).json();
      await client.deleteTodo(created.id);
      const res = await client.deleteTodo(created.id);
      expectStatus(res, 404);
    });
  });
});
