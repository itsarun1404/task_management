import { Op, fn, col } from "sequelize";

import TaskTable from "../../Task/Model/task.js";

/**
 * Get Dashboard Statistics
 * GET /api/dashboard/stats
 */

export const getDashboardStats = async (req, res) => {
    try {
        const where = {};

        // Members see only their assigned tasks
        if (req.user.role === "user") {
            where.assignedTo = req.user.id;
        }

        const [
            totalTasks,
            pendingTasks,
            inProgressTasks,
            completedTasks,
            highPriorityTasks,
            overdueTasks
        ] = await Promise.all([
            TaskTable.count({ where }),

            TaskTable.count({
                where: { ...where, status: "PENDING" }
            }),

            TaskTable.count({
                where: { ...where, status: "IN_PROGRESS" }
            }),

            TaskTable.count({
                where: { ...where, status: "COMPLETED" }
            }),

            TaskTable.count({
                where: { ...where, priority: "HIGH" }
            }),

            TaskTable.count({
                where: {
                    ...where,
                    dueDate: {
                        [Op.lt]: new Date()
                    },
                    status: {
                        [Op.ne]: "COMPLETED"
                    }
                }
            })
        ]);

        return res.status(200).json({
            success: true,
            message: "Dashboard statistics fetched successfully",
            data: {
                totalTasks,
                pendingTasks,
                inProgressTasks,
                completedTasks,
                highPriorityTasks,
                overdueTasks
            }
        });

    } catch (error) {
        console.error("Dashboard Statistics Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};