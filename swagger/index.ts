import express from "express";
import swaggerUi from "swagger-ui-express";

const app = express();
const PORT = process.env.PORT || 8081;

// Serve Swagger UI with multiple remote URLs
app.use(
  "/index",
  swaggerUi.serve,
  swaggerUi.setup(null, {
    explorer: true,
    swaggerOptions: {
      urls: [
        { url: "/docs/spec/auth-service:4000", name: "Auth Service" },
        { url: "/docs/spec/users-service:3000", name: "Users Service" },
      ],
    },
  })
);

app.get("/spec/:service", async (req, res) => {
  try {
    const url = `http://${req.params.service}/openapi.json`;
    console.log({ url });
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Failed to fetch auth service spec:", error);
    res.status(500).json({ error: "Failed to fetch API spec" });
  }
});

app.get("/health", (_req, res) => {
  res.send("Swagger service is running");
});

app.listen(PORT, () => {
  console.log(`Swagger service running on port ${PORT} → /docs`);
});
