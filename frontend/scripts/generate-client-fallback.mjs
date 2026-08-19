import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const specPath = path.resolve(root, "../backend/src/openapi/openapi.json");
const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));

const operations = Object.entries(spec.paths).flatMap(([pathName, methods]) =>
  Object.entries(methods).map(([method, operation]) => ({
    path: pathName,
    method,
    operation,
  }))
);

if (operations.length !== 13) {
  throw new Error(`Expected 13 operations, found ${operations.length}`);
}

const expectedOperationIds = [
  "registerUser",
  "loginUser",
  "refreshToken",
  "logoutUser",
  "getProducts",
  "createProduct",
  "getProductById",
  "updateProduct",
  "deleteProduct",
  "getCart",
  "addItemToCart",
  "placeOrder",
  "getOrderHistory",
];

const actualOperationIds = operations
  .map(({ operation }) => operation.operationId)
  .filter(Boolean);

for (const operationId of expectedOperationIds) {
  if (!actualOperationIds.includes(operationId)) {
    throw new Error(`Missing OpenAPI operationId: ${operationId}`);
  }
}

console.log(`OpenAPI contract verified: ${operations.length} operations.`);
console.log(
  "Run `npm run generate:client` to regenerate src/api/generated from the contract."
);
