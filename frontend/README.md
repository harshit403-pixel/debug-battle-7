# E-Commerce Frontend

React + Vite + TypeScript storefront consuming the backend's generated OpenAPI Axios client.

## Run

```bash
npm install
npm run dev
```

The Vite app runs on:

```text
http://localhost:3000
```

Configure the backend:

```env
VITE_API_URL=http://localhost:5000/api
```

## Pages

- `/` — product catalog + search/filter
- `/products/:id` — product detail + add to cart
- `/login` — login
- `/register` — registration
- `/cart` — authenticated cart + checkout
- `/orders` — authenticated order history
- `/admin` — admin product CRUD

## API integration

All 13 backend operations are integrated through:

```text
src/api/index.ts
```

The generated client is in:

```text
src/api/generated
```

The UI does not create ad-hoc Axios requests.

## Authentication

`src/api/interceptors.ts` handles:

1. Access-token attachment through the generated OpenAPI client's `OpenAPI.TOKEN`.
2. Detection of expired access tokens through HTTP 401.
3. A single shared refresh request for concurrent failures.
4. Refresh-token rotation.
5. Retrying the original request with the new access token.
6. Clearing the local session if refresh fails.

Authentication code is intentionally outside `src/api/generated`, so client regeneration does not overwrite it.

## Regenerate the client

```bash
npm run generate:client
```

This delegates to the backend OpenAPI generator.

Verify the contract:

```bash
npm run verify:contract
```
