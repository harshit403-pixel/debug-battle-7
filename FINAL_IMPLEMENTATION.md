# Final Implementation Summary

## Task 1 — Frontend

The React storefront is complete against the backend contract.

Integrated UI:

- authentication
- product listing
- product search/category filter
- product details
- add to cart
- cart display
- checkout/order placement
- order history
- admin product create
- admin product update
- admin product delete
- session restore after reload

## Task 2 — All APIs

All 13 backend operations are integrated through `frontend/src/api/index.ts`.

No UI page directly constructs a raw API URL.

## Task 3 — Documentation

Scalar documentation is available at:

`GET /docs`

The OpenAPI document is available at:

`GET /openapi.json`

The OpenAPI contract is version 3.0.3 and documents authentication, request bodies, query parameters, security, response models, and errors.

## Task 4 — Extra marks

The project uses a contract-first workflow:

```text
Route annotations
       ↓
swagger-jsdoc
       ↓
OpenAPI 3.0.3
       ↓
openapi-typescript-codegen
       ↓
generated Axios client
       ↓
React API wrappers
```

Run:

```bash
cd backend
npm run generate:openapi
npm run generate:client
```

or:

```bash
cd frontend
npm run generate:client
```

## Task 5 — Axios interceptor / generated-client override bug

The original interceptor was installed on one Axios instance while the generated API layer used a different Axios instance. As a result, generated requests could bypass the refresh interceptor.

The final solution uses the Axios instance actually used by the generated client:

- generated requests use the global Axios instance
- auth logic is kept in `src/api/interceptors.ts`
- the access token is supplied through `OpenAPI.TOKEN`
- refresh uses a separate Axios client so refresh cannot recursively trigger itself
- concurrent 401 responses share one `refreshPromise`
- the original request receives the new access token before retry
- refresh/login/register/logout endpoints are excluded from automatic refresh
- failed refresh clears the local session

Because the interceptor is outside `src/api/generated`, regenerating the client does not overwrite the authentication implementation.

## Additional bug fixes

- new users now default to `role: "user"`
- cart quantities cannot exceed current product stock
- product search checks both name and description
- stock decrement is conditional on sufficient stock
- invalid MongoDB IDs return 400 instead of falling into a generic 500
- Mongoose validation errors return structured 400 responses
- API errors now include `statusCode`
- frontend session state survives a page reload
- frontend refresh-token URL works whether `VITE_API_URL` includes `/api` or not
- order dates use the actual `createdAt` value
- unknown frontend routes redirect to the storefront
