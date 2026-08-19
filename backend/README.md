# E-Commerce Backend

Node.js + Express + TypeScript + MongoDB backend with:

- Controller → Service → Repository architecture
- JWT access/refresh authentication
- Refresh-token rotation with hashed database records
- OpenAPI 3.0.3 contract
- Scalar API documentation
- Automatic Axios client generation for the React frontend

## API surface

Exactly 13 operations are documented:

1. `POST /api/users/register`
2. `POST /api/users/login`
3. `POST /api/users/refresh-token`
4. `POST /api/users/logout`
5. `GET /api/products`
6. `GET /api/products/:id`
7. `POST /api/products`
8. `PUT /api/products/:id`
9. `DELETE /api/products/:id`
10. `GET /api/cart`
11. `POST /api/cart`
12. `POST /api/orders`
13. `GET /api/orders`

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

Build:

```bash
npm run build
npm start
```

Type-check:

```bash
npm run typecheck
```

## OpenAPI

Generate the contract:

```bash
npm run generate:openapi
```

The generated specification is synchronized to:

```text
backend/generated/openapi.json
backend/src/openapi/openapi.json
openapi/openapi.json
```

Generate the frontend Axios client:

```bash
npm run generate:client
```

The command reads the generated OpenAPI contract and writes:

```text
frontend/src/api/generated
```

## Docs

```text
http://localhost:5000/docs
http://localhost:5000/openapi.json
```

Scalar is served at `/docs`.

## Authentication

Access tokens are short-lived and can be supplied as:

```http
Authorization: Bearer <access-token>
```

The backend also accepts the `accessToken` httpOnly cookie.

Refresh tokens are accepted from:

- the `refreshToken` httpOnly cookie
- `POST /api/users/refresh-token` request body

Successful refreshes rotate the refresh token. Only its SHA-256 hash is stored in MongoDB.

## Admin

Products can be created, updated, and deleted only by users with:

```text
role = admin
```

For local testing, change a user's role directly in MongoDB.

## Important implementation fixes

The backend now:

- defaults new users to the `user` role
- validates cart quantities as positive integers
- prevents adding more units to a cart than current stock
- searches both product name and description
- uses an atomic stock decrement condition when placing orders
- returns structured `statusCode` fields in API errors
- handles Mongoose validation/cast errors as 400 responses
- documents every API operation in OpenAPI
