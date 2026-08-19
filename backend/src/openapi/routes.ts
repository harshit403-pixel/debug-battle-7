import { Router, Request, Response } from "express";
import openapiDocument from "./openapi.json";

const router = Router();

router.get("/openapi.json", (_req: Request, res: Response) => {
  res.json(openapiDocument);
});

router.get("/docs", (_req: Request, res: Response) => {
  res.type("html").send(`<!doctype html>
<html>
  <head>
    <title>E-Commerce API Docs</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <script
      id="api-reference"
      data-url="/openapi.json"
      src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"
    ></script>
  </body>
</html>`);
});

export default router;
