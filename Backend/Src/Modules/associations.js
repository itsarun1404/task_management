
import UserTable from "./User/Model/user.js";
import TaskTable from "./Task/Model/task.js";

UserTable.hasMany(TaskTable, {
    foreignKey: "assignedTo",
    as: "assignedTasks"
});

TaskTable.belongsTo(UserTable, {
    foreignKey: "assignedTo",
    as: "assignee"
});

export {
    UserTable,
    TaskTable
};
