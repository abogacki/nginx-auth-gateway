import swaggerJsdoc from "swagger-jsdoc";

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Auth Service API",
      version: "1.0.0",
      description: "Authentication and authorization service",
    },
  },
  apis: ["./index.ts"], // Path to the API docs
};

export const specs = swaggerJsdoc(swaggerOptions);