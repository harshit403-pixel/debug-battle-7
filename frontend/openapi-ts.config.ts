/**
 * Client generation is intentionally delegated to the backend package so the
 * OpenAPI document and generated Axios client always come from one command.
 *
 * Run:
 *   npm run generate:client
 *
 * This file is retained as a small source-of-truth note for editors and tools.
 */
export default {
  input: "../backend/src/openapi/openapi.json",
  output: "src/api/generated",
};
