import express from "express";
import cookieParser from "cookie-parser";
import { specs } from "./setup/swagger";

const app = express();
app.use(cookieParser());

/** @openapi
 * /users/health:
 *   get:
 *     summary: Users Health check
 *     responses:
 *       200:
 *         description: Health check successful
 *       500:
 *         description: Health check failed
 */
app.get("/health", (req, res) => {
  console.log("Hello hello");
  res.send("Hello hello");
});

const TOKEN_COOKIE_NAME = "auth_token";
const TOKEN = "1234567890";

/** @openapi
 * /users/me:
 *   get:
 *     summary: Get user information
 *     responses:
 *       200:
 *         description: User information retrieved successfully
 *       401:
 *         description: Unauthorized
 */
app.get("/me", (req, res) => {
  console.log("Hello");
  if (req.cookies[TOKEN_COOKIE_NAME] === TOKEN) {
    res.send("Hello me");
  } else {
    res.status(401).send("Unauthenticated");
  }
});

app.get("/openapi.json", (req, res) => {
  console.log("openapi.json");
  res.json(specs);
});

app.listen(process.env.PORT, () => {
  console.log(process.env.PORT);
  console.log(`Server is running on port ${process.env.PORT}`);
});
