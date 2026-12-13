
import express from "express";

import { getDashboardStats } from "../Controller/dashboardController.js";

import { authenticate } from "../../../Middleware/Authendications/authendications.js";

const router = express.Router();

// Dashboard 
router.get(
    "/stats",
    authenticate,
    getDashboardStats
);

export default router;
