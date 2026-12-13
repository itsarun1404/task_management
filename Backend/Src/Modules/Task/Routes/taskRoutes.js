
import express from "express";

import {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    updateTaskStatus
} from "../Controller/taskController.js";

import { authenticate } from "../../../Middleware/Authendications/authendications.js";
import { authorizeRoles } from "../../../Middleware/Authendications/roleAutherization.js";

const router = express.Router();

// Create task (Admin only)
router.post(
    "/",
    authenticate,
    authorizeRoles("admin"),
    createTask
);

// Get all tasks (Admin and Member)
router.get("/", authenticate, getTasks);

// Get task by ID
router.get("/:id", authenticate, getTaskById);

// Update task (Admin only)
router.put(
    "/:id",
    authenticate,
    authorizeRoles("admin"),
    updateTask
);

// Delete task (Admin only)
router.delete(
    "/:id",
    authenticate,
    authorizeRoles("admin"),
    deleteTask
);

// Update task status (ownership check must be in controller)
router.patch(
    "/:id/status",
    authenticate,
    updateTaskStatus
);

export default router;
