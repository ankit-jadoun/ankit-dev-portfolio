import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDatabase } from "./config/db.js";
import { createContactRoutes } from "./routes/contactRoutes.js";
import { contactLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp({
  databaseConnector = connectDatabase,
  ContactModel,
  contactRateLimiter = contactLimiter,
  handleError = errorHandler,
} = {}) {
  const app = express();
  const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin))
          return callback(null, true);
        return callback(new Error("Origin is not allowed by CORS."));
      },
    }),
  );
  app.use(express.json({ limit: "10kb" }));

  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

  const ensureMongoConnection = async (_req, res, next) => {
    try {
      await databaseConnector();
      return next();
    } catch {
      return res
        .status(503)
        .json({
          message:
            "The contact form is temporarily unavailable. Please try again later.",
        });
    }
  };

  app.use(
    "/api/contact",
    contactRateLimiter,
    ensureMongoConnection,
    createContactRoutes({ ContactModel }),
  );
  app.use(handleError);
  return app;
}

const app = createApp();
export default app;
