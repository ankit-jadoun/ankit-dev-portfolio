import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDatabase } from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";
import { contactLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const port = Number(process.env.PORT || 5000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const resumePath = path.join(__dirname, "public", "resume.pdf");
const clientBuildPath = path.resolve(__dirname, "../client/dist");
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(",").map((origin) => origin.trim()).filter(Boolean);

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS."));
  }
}));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.get("/api/resume", (req, res) => {
  res.download(resumePath, "Ankit-Jadoun-Resume.pdf", (error) => {
    if (error && !res.headersSent) res.status(404).json({ message: "Resume PDF has not been added yet." });
  });
});
app.use("/api/contact", contactLimiter, contactRoutes);
app.use(express.static(clientBuildPath, { index: false }));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(clientBuildPath, "index.html"), (error) => {
    if (error && !res.headersSent) next(error);
  });
});
app.use(errorHandler);

connectDatabase().catch((error) => {
  console.error("MongoDB connection failed:", error.message);
  process.exitCode = 1;
}).finally(() => {
  app.listen(port, () => console.log("Portfolio API listening on port " + port));
});
