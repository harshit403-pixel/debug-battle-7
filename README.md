# E-Commerce Full-Stack OpenAPI Challenge

A TypeScript/Express/MongoDB backend and React/Vite storefront built around a single OpenAPI contract.

## Completed challenge tasks

### 1. Frontend completed against the backend
The storefront now covers the full API surface:

| API | Frontend usage |
|---|---|
| Register | Register page |
| Login | Login page |
| Refresh token | Session bootstrap + automatic 401 recovery |
| Logout | Navbar |
| List products | Storefront + admin |
| Get product | Product detail page |
| Create product | Admin catalog |
| Update product | Admin catalog |
| Delete product | Admin catalog |
| Get cart | Cart page |
| Add to cart | Product detail |
| Place order | Cart page |
| Order history | Orders page |

### 2. Every API integrated
All 13 operations are exposed through `frontend/src/api/index.ts`, and the UI uses those wrappers rather than making ad-hoc HTTP requests.

### 3. OpenAPI + Scalar documentation
The backend exposes:

- `GET /openapi.json` — OpenAPI 3.0.3 contract
- `GET /docs` — Scalar API documentation

The source contract is generated from the backend route annotations and synchronized to:

- `backend/generated/openapi.json`
- `backend/src/openapi/openapi.json`
- `openapi/openapi.json`

### 4. Automatic OpenAPI client generation
The generated Axios client lives in:

`frontend/src/api/generated`

Run:

```bash
cd frontend
npm run generate:client
```

That delegates to the backend generator, so the OpenAPI document and client are generated from the same contract.

### 5. Access + refresh token interceptor fixed
The important bug was that the custom Axios interceptor was attached to an Axios instance that the generated client did not use.

The final implementation:

- keeps auth logic outside generated files
- uses the generated client's Axios request path
- attaches the access token through `OpenAPI.TOKEN`
- sends credentials/cookies
- shares one refresh request across concurrent 401 responses
- rotates and persists the refresh token
- updates the failed request's `Authorization` header before retrying
- never refreshes login/register/refresh/logout requests
- clears the session when refresh fails

This means regenerating `src/api/generated` does not overwrite the authentication logic.

## Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Set:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_db

ACCESS_TOKEN_SECRET=your_super_secret_access_token_key
ACCESS_TOKEN_EXPIRES_IN=15m

REFRESH_TOKEN_SECRET=your_super_secret_refresh_token_key
REFRESH_TOKEN_EXPIRES_IN=30d

CLIENT_ORIGIN=http://localhost:3000
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Optional:

```env
VITE_API_URL=http://localhost:5000/api
```

The client accepts either `http://localhost:5000` or `http://localhost:5000/api` and normalizes the URL.

## Documentation

Start the backend and open:

```text
http://localhost:5000/docs
http://localhost:5000/openapi.json
```

## Contract generation

From the backend:

```bash
npm run generate:openapi
npm run generate:client
```

From the frontend:

```bash
npm run generate:client
npm run verify:contract
```

The contract verifier expects exactly 13 operations and checks every required operation ID.

## Authentication design

The backend issues:

- a short-lived access JWT
- a long-lived refresh JWT
- httpOnly cookies for both tokens

The frontend also keeps the current session metadata and refresh token locally so a page reload can bootstrap the session. Access-token authentication is applied through the generated OpenAPI client's `OpenAPI.TOKEN` resolver.

Refresh tokens are hashed before being stored in MongoDB and are rotated on every successful refresh.

## Architecture

```text
React UI
   ↓
frontend/src/api/index.ts
   ↓
generated OpenAPI Axios services
   ↓
Axios auth interceptor
   ↓
Express routes
   ↓
Controllers
   ↓
Services
   ↓
Repositories
   ↓
MongoDB
```

Generated code is disposable. Authentication behavior belongs in `frontend/src/api/interceptors.ts` and `frontend/src/api/auth-store.ts`.
