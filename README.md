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
