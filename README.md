# Playwright API Test Automation — Gorest

> REST API test suite built with **Playwright** and **TypeScript** — testing full CRUD operations on [Gorest](https://gorest.co.in), a real public REST API with authentication.

![Playwright](https://img.shields.io/badge/Playwright-2D9050?style=flat&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?style=flat&logo=github-actions&logoColor=white)

**Live API:** https://gorest.co.in

---

## Coverage

| Module | Endpoints Tested                                |
|--------|-------------------------------------------------|
| Users  | GET list, GET by ID, POST create, PUT update, DELETE |
| Posts  | GET list, GET by ID, POST create, DELETE        |
| Todos  | GET list, POST create, PUT update, DELETE       |

---

## Test Cases

| Test Suite | Test Case | Expected Result |
|---|---|---|
| **Posts** | GET /public/v2/posts should return 200 and a list of posts | 200 OK with array of posts |
| | Each post should have required fields | All posts contain id, user_id, title, body |
| | POST /public/v2/posts should create a post and return 201 | 201 Created with post data |
| | Should return 401 without auth token | 401 Unauthorized |
| | Should return 422 when post has no title | 422 Unprocessable Entity |
| | Should return 422 when post has no body | 422 Unprocessable Entity |
| | GET /public/v2/posts/:id should return post by valid ID | 200 OK with matching post data |
| | Should return 404 for non-existent post ID | 404 Not Found |
| | DELETE /public/v2/posts/:id should delete a post and return 204 | 204 No Content |
| | Should return 404 when fetching deleted post | 404 Not Found |
| | Should return 404 for non-existent post ID on delete | 404 Not Found |
| **Users** | GET /public/v2/users should return 200 and a list of users | 200 OK with array of users |
| | Each user should have required fields | All users contain id, name, email, status, gender |
| | POST /public/v2/users should create a user and return 201 | 201 Created with user data |
| | Should return 401 without auth token | 401 Unauthorized |
| | Should return 422 when user has invalid email | 422 Unprocessable Entity |
| | GET /public/v2/users/:id should return user by valid ID | 200 OK with matching user data |
| | Should return 404 for non-existent user ID | 404 Not Found |
| | PUT /public/v2/users/:id should update a user and return 200 | 200 OK with updated user data |
| | DELETE /public/v2/users/:id should delete a user and return 204 | 204 No Content |
| **Todos** | GET /public/v2/todos should return 200 and a list of todos | 200 OK with array of todos |
| | Each todo should have required fields | All todos contain id, user_id, title, due_on, status |
| | POST /public/v2/todos should create a todo and return 201 | 201 Created with todo data |
| | Should return 422 when todo has invalid fields | 422 Unprocessable Entity |
| | GET /public/v2/todos/:id should return todo by valid ID | 200 OK with matching todo data |
| | PUT /public/v2/todos/:id should update a todo and return 200 | 200 OK with updated todo data |
| | DELETE /public/v2/todos/:id should delete a todo and return 204 | 204 No Content |

---

## Project Structure

```
playwright-api-tests-gorest/
├── tests/
│   ├── users/            # User CRUD API tests
│   ├── posts/            # Posts API tests
│   └── todos/            # Todos API tests
├── utils/
│   ├── api-client.ts     # Base request wrapper with auth
│   └── helpers.ts        # Shared assertions and utilities
├── data/
│   └── test-data.ts      # Reusable payloads
├── .github/workflows/    # CI/CD pipeline
├── playwright.config.ts
└── package.json
```

---

## Getting Started

### 1. Get Your API Token

- Go to https://gorest.co.in
- Click **Login** (top right) → sign in with GitHub or Google
- Copy your **Access Token** from your profile

### 2. Install & Configure

```bash
git clone https://github.com/irmatampubolon/playwright-api-tests-gorest.git
cd playwright-api-tests-gorest
npm install
```

Create a `.env` file in the root:

```env
GOREST_TOKEN=your_token_here
```

### 3. Run Tests

```bash
# Run all tests
npx playwright test

# Run specific module
npx playwright test tests/users
npx playwright test tests/posts

# View HTML report
npx playwright show-report
```

### 4. View Test Reports

#### Local Report
After running tests locally, view the HTML report:

```bash
npx playwright show-report
```

The report opens in your default browser showing:
- Test results (passed/failed)
- Execution timeline
- Error details and stack traces
- Screenshots and videos (if configured)

#### GitHub Pages Report (CI/CD)
When tests run in GitHub Actions:

1. Reports are automatically deployed to GitHub Pages
2. Access reports at:
   ```
   https://[your-username].github.io/playwright-api-tests-gorest/reports/[run-number]/
   ```

3. Each test run gets its own numbered folder for easy comparison
4. Reports are retained for 14 days as artifacts

To enable GitHub Pages:
- Go to **Settings** → **Pages**
- Select **Deploy from a branch** → `gh-pages` branch
- Reports will be publicly accessible after first test run

---

## Testing Approach

- **CRUD lifecycle** — create → read → update → delete per resource
- **Schema validation** — all response fields and types are verified
- **Status codes** — 200, 201, 204, 401, 404, 422 are tested
- **Auth** — Bearer token required for write operations, tested with and without token
- **Data isolation** — each test creates and cleans up its own data

---

## Notes on Gorest

- Write operations (POST, PUT, DELETE) require a Bearer token
- GET operations on `/public/v2/` are open and don't require auth
- The API uses `application/json` for both requests and responses
- Deleted resources return 204 No Content

---

## Author

**Irma Tampubolon**
Senior QA Engineer | Playwright & TypeScript

- GitHub: [github.com/irmatampubolon](https://github.com/irmatampubolon)
- LinkedIn: [linkedin.com/in/irma-tampubolon](https://linkedin.com/in/irma-tampubolon)
