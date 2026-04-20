import { APIRequestContext } from '@playwright/test';

/**
 * Gorest API client.
 * Handles Bearer token auth for all write operations.
 * Token is loaded from GOREST_TOKEN environment variable.
 */
export class GorestClient {
  private request: APIRequestContext;
  private token: string;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.token   = process.env.GOREST_TOKEN || '';
  }

  private authHeaders(): Record<string, string> {
    return {
      'Content-Type':  'application/json',
      'Accept':        'application/json',
      'Authorization': `Bearer ${this.token}`,
    };
  }

  private publicHeaders(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      'Accept':       'application/json',
    };
  }


  async getUsers(page = 1, perPage = 10) {
    return this.request.get('/public/v2/users', {
      headers: this.publicHeaders(),
      params: { page: String(page), per_page: String(perPage) },
    });
  }

  async getUserById(id: number) {
    return this.request.get(`/public/v2/users/${id}`, {
      headers: this.publicHeaders(),
    });
  }

  async createUser(payload: object) {
    return this.request.post('/public/v2/users', {
      headers: this.authHeaders(),
      data: payload,
    });
  }

  async updateUser(id: number, payload: object) {
    return this.request.put(`/public/v2/users/${id}`, {
      headers: this.authHeaders(),
      data: payload,
    });
  }

  async deleteUser(id: number) {
    return this.request.delete(`/public/v2/users/${id}`, {
      headers: this.authHeaders(),
    });
  }


  async getPosts() {
    return this.request.get('/public/v2/posts', {
      headers: this.publicHeaders(),
    });
  }

  async getPostById(id: number) {
    return this.request.get(`/public/v2/posts/${id}`, {
      headers: this.publicHeaders(),
    });
  }

  async createPost(payload: object) {
    return this.request.post('/public/v2/posts', {
      headers: this.authHeaders(),
      data: payload,
    });
  }

  async deletePost(id: number) {
    return this.request.delete(`/public/v2/posts/${id}`, {
      headers: this.authHeaders(),
    });
  }


  async getTodos() {
    return this.request.get('/public/v2/todos', {
      headers: this.publicHeaders(),
    });
  }

  async createTodo(payload: object) {
    return this.request.post('/public/v2/todos', {
      headers: this.authHeaders(),
      data: payload,
    });
  }

  async updateTodo(id: number, payload: object) {
    return this.request.put(`/public/v2/todos/${id}`, {
      headers: this.authHeaders(),
      data: payload,
    });
  }

  async deleteTodo(id: number) {
    return this.request.delete(`/public/v2/todos/${id}`, {
      headers: this.authHeaders(),
    });
  }


  async createUserNoAuth(payload: object) {
    return this.request.post('/public/v2/users', {
      headers: this.publicHeaders(),
      data: payload,
    });
  }
}
