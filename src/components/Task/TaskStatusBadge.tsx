import type React from "react";
import type { TaskStatus } from "../../types/task.types";

interface TaskStatusBadgeProps {
    status: TaskStatus;
}

const statusStyles: Record<TaskStatus, string> = {
    Todo: 'badge bg-secondary',
    Doing: 'badge bg-warning text-dark',
    Done: 'badge bg-success',
}

const TaskStatusBadge: React.FC<TaskStatusBadgeProps> = ({ status }) => {
    return <span className={statusStyles[status]}>{status}</span>
}

export default TaskStatusBadge;