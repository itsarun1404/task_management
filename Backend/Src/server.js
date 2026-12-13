
import "./Config/loadEnv.js";

import app from "./app.js";

import sequelize from "./Config/DB_connection.js";
import "./Modules/associations.js";


const PORT = process.env.PORT || 5000;


// Start Server

const startServer = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();

        console.log("PostgreSQL connected successfully ...");

        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`Environment: ${process.env.NODE_ENV}`);
            console.log(`API: http://localhost:${PORT}/api`);
        });

        // Graceful shutdown
        const shutdown = async () => {
            console.log("Shutting down server...");

            server.close(async () => {
                await sequelize.close();
                console.log("Database connection closed");
                process.exit(0);
            });
        };

        process.on("SIGINT", shutdown);
        process.on("SIGTERM", shutdown);

    } catch (error) {
        console.error("Server startup failed:", error);
        await sequelize.close();
        process.exit(1);
    }
};

startServer();
