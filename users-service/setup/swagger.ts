import swaggerJsdoc from "swagger-jsdoc";

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Users Service API",
      version: "1.0.0",
      description: "Users service",
    },
  },
  apis: ["./index.ts"],
};

export const specs = swaggerJsdoc(swaggerOptions);
