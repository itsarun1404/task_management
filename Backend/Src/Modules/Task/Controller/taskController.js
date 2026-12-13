import { Op } from "sequelize";

import TaskTable from "../Model/task.js";
import UserTable from "../../User/Model/user.js";

/**
 * Create Task
 * POST /api/tasks
 * Admin only
 */
export const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            assignedTo,
            priority,
            dueDate
        } = req.body;

        console.log(priority,"reqqqbodyyy____",req.body)
        if (!title || !assignedTo) {
            return res.status(400).json({
                success: false,
                message: "Title and assigned user are required"
            });
        }

        const assignedUser = await UserTable.findByPk(assignedTo);

        console.log("assignedUser___", assignedUser)
        if (!assignedUser || assignedUser.role !== "user") {
            return res.status(400).json({
                success: false,
                message: "Please assign the task to a valid team member"
            });
        }

        const task = await TaskTable.create({
            title,
            description,
            assignedTo,
            priority: priority || "MEDIUM",
            status: "PENDING",
            dueDate: dueDate || null
        });

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        console.error("Create Task Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

/**
 * Get All Tasks
 * GET /api/tasks
 * Admin: All tasks
 * Member: Assigned tasks only
 */
export const getTasks = async (req, res) => {
    try {
        const {
            search,
            status,
            priority,
            page = 1,
            limit = 10
        } = req.query;

        const pageNumber = Math.max(1, Number(page) || 1);
        const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

        const where = {};

        if (req.user.role === "user") {
            where.assignedTo = req.user.id;
        }

        if (search) {
            where.title = {
                [Op.iLike]: `%${search}%`
            };
        }

        if (status) where.status = status;
        if (priority) where.priority = priority;

        const { count, rows } = await TaskTable.findAndCountAll({
            where,
            include: [{
                model: UserTable,
                as: "assignee",
                attributes: ["id", "name", "email"]
            }],
            order: [["createdAt", "DESC"]],
            limit: pageSize,
            offset: (pageNumber - 1) * pageSize
        });

        return res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: {
                tasks: rows,
                pagination: {
                    totalRecords: count,
                    currentPage: pageNumber,
                    totalPages: Math.ceil(count / pageSize),
                    limit: pageSize
                }
            }
        });

    } catch (error) {
        console.error("Get Tasks Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

/**
 * Get Task By ID
 * GET /api/tasks/:id
 */
export const getTaskById = async (req, res) => {
    try {
        const task = await TaskTable.findByPk(req.params.id, {
            include: [{
                model: UserTable,
                as: "assignee",
                attributes: ["id", "name", "email"]
            }]
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            String(task.assignedTo) !== String(req.user.id)
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot access this task"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task fetched successfully",
            data: task
        });

    } catch (error) {
        console.error("Get Task Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

/**
 * Update Task
 * PUT /api/tasks/:id
 * Admin only
 */
export const updateTask = async (req, res) => {
    try {
        const {
            title,
            description,
            assignedTo,
            priority,
            status,
            dueDate
        } = req.body;

        const task = await TaskTable.findByPk(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (assignedTo !== undefined) {
            const assignedUser = await UserTable.findByPk(assignedTo);

            if (!assignedUser || assignedUser.role !== "user") {
                return res.status(400).json({
                    success: false,
                    message: "Please assign the task to a valid team member"
                });
            }
        }

        await task.update({
            ...(title !== undefined && { title }),
            ...(description !== undefined && { description }),
            ...(assignedTo !== undefined && { assignedTo }),
            ...(priority !== undefined && { priority }),
            ...(status !== undefined && { status }),
            ...(dueDate !== undefined && { dueDate })
        });

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        console.error("Update Task Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

/**
 * Delete Task
 * DELETE /api/tasks/:id
 * Admin only
 */
export const deleteTask = async (req, res) => {
    try {
        const task = await TaskTable.findByPk(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        await task.destroy();

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.error("Delete Task Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

/**
 * Update Task Status
 * PATCH /api/tasks/:id/status
 * Admin: Any task
 * Member: Own assigned task only
 */
export const updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "PENDING",
            "IN_PROGRESS",
            "COMPLETED"
        ];

        console.log("status___",status)

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task status"
            });
        }

        const task = await TaskTable.findByPk(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (
            req.user.role !== "admin" &&
            String(task.assignedTo) !== String(req.user.id)
        ) {
            return res.status(403).json({
                success: false,
                message: "You can only update your assigned tasks"
            });
        }

        await task.update({ status });

        return res.status(200).json({
            success: true,
            message: "Task status updated successfully",
            data: task
        });

    } catch (error) {
        console.error("Update Task Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};