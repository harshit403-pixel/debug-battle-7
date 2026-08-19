import swaggerJsdoc from "swagger-jsdoc";

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.3",
    info: {
      title: "E-Commerce API",
      version: "1.0.0",
      description:
        "Contract-first e-commerce API with JWT access/refresh authentication, products, cart, and orders.",
      contact: {
        name: "E-Commerce API",
      },
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local development server",
      },
    ],
    tags: [
      {
        name: "Authentication",
        description: "Registration, login, refresh-token rotation, and logout.",
      },
      {
        name: "Products",
        description: "Public product discovery and admin catalog management.",
      },
      {
        name: "Cart",
        description: "Authenticated shopping-cart operations.",
      },
      {
        name: "Orders",
        description: "Authenticated order placement and order history.",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Short-lived access JWT.",
        },
      },
      schemas: {
        User: {
          type: "object",
          required: ["id", "name", "email", "role"],
          properties: {
            id: { type: "string", example: "66b123456789abcdef123456" },
            name: { type: "string", example: "Harshit" },
            email: {
              type: "string",
              format: "email",
              example: "harshit@example.com",
            },
            role: {
              type: "string",
              enum: ["user", "admin"],
              example: "user",
            },
          },
        },
        Product: {
          type: "object",
          required: [
            "_id",
            "name",
            "description",
            "price",
            "category",
            "stock",
            "imageUrl",
          ],
          properties: {
            _id: { type: "string" },
            name: { type: "string", example: "Wireless Headphones" },
            description: {
              type: "string",
              example: "Noise cancelling wireless headphones",
            },
            price: { type: "number", minimum: 0, example: 2999 },
            category: { type: "string", example: "electronics" },
            stock: { type: "integer", minimum: 0, example: 25 },
            imageUrl: {
              type: "string",
              format: "uri",
              example: "https://example.com/product.jpg",
            },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        CartItemInput: {
          type: "object",
          required: ["productId", "quantity"],
          properties: {
            productId: { type: "string", example: "66b123456789abcdef123456" },
            quantity: { type: "integer", minimum: 1, example: 2 },
          },
        },
        CartItem: {
          type: "object",
          required: ["product", "quantity"],
          properties: {
            product: { $ref: "#/components/schemas/Product" },
            quantity: { type: "integer", minimum: 1, example: 2 },
          },
        },
        Cart: {
          type: "object",
          required: ["items"],
          properties: {
            _id: { type: "string" },
            user: { type: "string" },
            items: {
              type: "array",
              items: { $ref: "#/components/schemas/CartItem" },
            },
          },
        },
        OrderItem: {
          type: "object",
          required: ["product", "quantity", "price"],
          properties: {
            product: { $ref: "#/components/schemas/Product" },
            quantity: { type: "integer", minimum: 1 },
            price: { type: "number", minimum: 0 },
          },
        },
        Order: {
          type: "object",
          required: [
            "_id",
            "user",
            "items",
            "totalAmount",
            "status",
            "createdAt",
            "updatedAt",
          ],
          properties: {
            _id: { type: "string" },
            user: { type: "string" },
            items: {
              type: "array",
              items: { $ref: "#/components/schemas/OrderItem" },
            },
            totalAmount: { type: "number", minimum: 0 },
            status: {
              type: "string",
              enum: [
                "pending",
                "processing",
                "shipped",
                "delivered",
                "cancelled",
              ],
            },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        AuthResult: {
          type: "object",
          required: ["user", "accessToken", "refreshToken"],
          properties: {
            user: { $ref: "#/components/schemas/User" },
            accessToken: { type: "string" },
            refreshToken: { type: "string" },
          },
        },
        RefreshResult: {
          type: "object",
          required: ["accessToken", "refreshToken"],
          properties: {
            accessToken: { type: "string" },
            refreshToken: { type: "string" },
          },
        },
        RegisterRequest: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: { type: "string", example: "Harshit" },
            email: { type: "string", format: "email", example: "harshit@example.com" },
            password: { type: "string", format: "password", minLength: 6 },
          },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", format: "email" },
            password: { type: "string", format: "password" },
          },
        },
        RefreshTokenRequest: {
          type: "object",
          properties: {
            refreshToken: { type: "string" },
          },
        },
        CreateProductRequest: {
          type: "object",
          required: ["name", "price", "category"],
          properties: {
            name: { type: "string" },
            description: { type: "string" },
            price: { type: "number", minimum: 0 },
            category: { type: "string" },
            stock: { type: "integer", minimum: 0 },
            imageUrl: { type: "string", format: "uri" },
          },
        },
        UpdateProductRequest: {
          type: "object",
          properties: {
            name: { type: "string" },
            description: { type: "string" },
            price: { type: "number", minimum: 0 },
            category: { type: "string" },
            stock: { type: "integer", minimum: 0 },
            imageUrl: { type: "string", format: "uri" },
          },
        },
        AddCartItemRequest: {
          type: "object",
          required: ["productId", "quantity"],
          properties: {
            productId: { type: "string" },
            quantity: { type: "integer", minimum: 1 },
          },
        },
        ApiResponse: {
          type: "object",
          required: ["statusCode", "data", "message", "success"],
          properties: {
            statusCode: { type: "integer" },
            data: {},
            message: { type: "string" },
            success: { type: "boolean" },
          },
        },
        AuthResponse: {
          allOf: [
            { $ref: "#/components/schemas/ApiResponse" },
            {
              type: "object",
              properties: {
                data: { $ref: "#/components/schemas/AuthResult" },
              },
            },
          ],
        },
        RefreshResponse: {
          allOf: [
            { $ref: "#/components/schemas/ApiResponse" },
            {
              type: "object",
              properties: {
                data: { $ref: "#/components/schemas/RefreshResult" },
              },
            },
          ],
        },
        ProductResponse: {
          allOf: [
            { $ref: "#/components/schemas/ApiResponse" },
            {
              type: "object",
              properties: {
                data: { $ref: "#/components/schemas/Product" },
              },
            },
          ],
        },
        ProductListResponse: {
          allOf: [
            { $ref: "#/components/schemas/ApiResponse" },
            {
              type: "object",
              properties: {
                data: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Product" },
                },
              },
            },
          ],
        },
        CartResponse: {
          allOf: [
            { $ref: "#/components/schemas/ApiResponse" },
            {
              type: "object",
              properties: {
                data: { $ref: "#/components/schemas/Cart" },
              },
            },
          ],
        },
        OrderResponse: {
          allOf: [
            { $ref: "#/components/schemas/ApiResponse" },
            {
              type: "object",
              properties: {
                data: { $ref: "#/components/schemas/Order" },
              },
            },
          ],
        },
        OrderListResponse: {
          allOf: [
            { $ref: "#/components/schemas/ApiResponse" },
            {
              type: "object",
              properties: {
                data: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Order" },
                },
              },
            },
          ],
        },
        ApiError: {
          type: "object",
          required: ["success", "statusCode", "message"],
          properties: {
            success: { type: "boolean", example: false },
            statusCode: { type: "integer", example: 400 },
            message: { type: "string", example: "Something went wrong" },
          },
        },
      },
    },
  },
  apis: ["./src/routes/**/*.ts"],
});

export default swaggerSpec;
