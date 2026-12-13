import UserTable from "../Model/user.js";

/**
 * Get All Users
 * GET /api/users
 * Admin only
 */
export const getUsers = async (req, res) => {
    try {
        const users = await UserTable.findAll({
            attributes: ["id", "name", "email", "role", "createdAt"],
            order: [["createdAt", "DESC"]]
        });

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });

    } catch (error) {
        console.error("Get Users Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

/**
 * Get User By ID
 * GET /api/users/:id
 */
export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        // Members can only view their own profile.
        if (req.user.role !== "admin" && String(req.user.id) !== String(id)) {
            return res.status(403).json({
                success: false,
                message: "You cannot access this user's details"
            });
        }

        const user = await UserTable.findByPk(id, {
            attributes: ["id", "name", "email", "role", "createdAt"]
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User details fetched successfully",
            data: user
        });

    } catch (error) {
        console.error("Get User By ID Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};