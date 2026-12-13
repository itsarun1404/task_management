
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { apiRateLimiter } from "./Middleware/Authendications/rateLimit.js";

import authRoutes from "./Modules/Auth/Routes/authRoutes.js";
import userRoutes from "./Modules/User/Routes/userRoutes.js";
import taskRoutes from "./Modules/Task/Routes/taskRoutes.js";
import dashboardRoutes from "./Modules/Dashboard/Routes/dashboardRoutes.js";

import { errorHandler } from "./Middleware/errorHandler.js";
import { notFound } from "./Middleware/notFound.js";

const app = express();

// Global Middleware

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

// Health Check

app.get("/api/health", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Task Management API is running"
    });
});

// API Rate Limiter
 
app.use("/api", apiRateLimiter);

// API Routes

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoutes);


// app.use(notFound);
// app.use(errorHandler);

export default app;
