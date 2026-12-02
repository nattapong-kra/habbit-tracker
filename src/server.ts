import express from "express";
import authRoutes from "./routes/authRoutes.ts";
import habitRoutes from "./routes/habitRoutes.ts";
import userRoutes from "./routes/userRoutes.ts";
import tagRoutes from "./routes/tagRoutes.ts";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { isTest } from "../env.ts";
import { errorHandler, notFound } from "./middleware/errorHandler.ts";

const app = express();

// Security
app.use(helmet());

// CORS
app.use(cors());

// Convert JSON body to object (req.body)
app.use(express.json());

// Convert URL encoded body to object (req.body)
app.use(express.urlencoded({ extended: true }));

// Logging middleware (only show logs in development)
app.use(
  morgan("dev", {
    skip: () => isTest(),
  }),
);
// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    service: "Habit Tracker API",
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

export { app };

export default app;
