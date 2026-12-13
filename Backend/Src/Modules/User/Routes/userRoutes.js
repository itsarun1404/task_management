
import express from "express";

import { getUsers, getUserById } from "../Controller/userController.js";

import { authenticate } from "../../../Middleware/Authendications/authendications.js";
import { authorizeRoles } from "../../../Middleware/Authendications/roleAutherization.js";

const router = express.Router();

// Get all team members (Admin only)
router.get(
    "/",
    authenticate,
    authorizeRoles("admin"),
    getUsers
);

// Get user details
router.get(
    "/:id",
    authenticate,
    getUserById
);

export default router;
