
import express from "express";

import { loginRateLimiter } from "../../../Middleware/Authendications/rateLimit.js";

import { login, getMe } from "../Controller/authController.js";
import { authenticate } from "../../../Middleware/Authendications/authendications.js";

const router = express.Router();

// User Login
router.post("/login", loginRateLimiter, login);

router.get("/me", authenticate, getMe);

export default router;
