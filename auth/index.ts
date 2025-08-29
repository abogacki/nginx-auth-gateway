import express from "express";
import cookieParser from "cookie-parser";
import { specs } from "./src/setup/swagger";

const TOKEN = "1234567890";
const COOKIE_NAME = "auth_token";
const PORT = process.env.PORT || 4000;

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// Documented endpoints
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 6
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 token:
 *                   type: string
 *       401:
 *         description: Invalid credentials
 */
app.post("/login", (req, res) => {
  console.log("------ login -----");
  console.log("------ login -----");
  console.log("------ login -----");
  console.log("------ login -----");
  // Your login logic
  res.cookie(COOKIE_NAME, TOKEN, {
    httpOnly: true,
    secure: true,
  });
  res.send("Login successful");
});

/**
 * @swagger
 * /auth/verify:
 *   get:
 *     summary: Verify authentication
 *     responses:
 *       200:
 *         description: Authentication successful
 *       401:
 *         description: Unauthorized
 */
app.get("/verify", (req, res) => {
  if (req.cookies[COOKIE_NAME] === TOKEN) {
    res.send("Verify successful");
  } else {
    res.status(401).send("Unauthorized");
  }
});

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout user
 *     responses:
 *       200:
 *         description: Logout successful
 */
app.post("/logout", (req, res) => {
  res.clearCookie(COOKIE_NAME);
  res.send("Logout successful");
});

app.get("/openapi.json", (req, res) => {
  console.log("Auth service openapi.json");
  res.json(specs);
});

app.get("/health", (req, res) => {
  res.send("Auth service is running");
});

app.listen(PORT, () => {
  console.log(`Auth service running on port ${PORT}`);
});
