import fs from "node:fs";
import path from "node:path";
import swaggerSpec from "../src/config/swagger";

const backendRoot = path.resolve(__dirname, "..");
const projectRoot = path.resolve(backendRoot, "..");

const outputs = [
  path.join(backendRoot, "generated", "openapi.json"),
  path.join(backendRoot, "src", "openapi", "openapi.json"),
  path.join(projectRoot, "openapi", "openapi.json"),
];

for (const outputPath of outputs) {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(
    outputPath,
    JSON.stringify(swaggerSpec, null, 2),
    "utf-8"
  );
  console.log(`OpenAPI specification generated at: ${outputPath}`);
}
