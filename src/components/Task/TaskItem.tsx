import type React from "react";
import type { Task, TaskStatus } from "../../types/task.types";
import TaskStatusBadge from "./TaskStatusBadge";
import { useToast } from "../../context/ToastContext";

interface TaskItemProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
    onStatusChange: (id: string, status: TaskStatus) => void;
}

const NEXT_STATUS_MAP: Record<TaskStatus, TaskStatus> = {
    Todo: 'Doing',
    Doing: 'Done',
    Done: 'Todo'
}

const TaskItem: React.FC<TaskItemProps> = ({
    task,
    onEdit,
    onDelete,
    onStatusChange
}) => {


    const { showToast } = useToast()

    const handleNextStatus = () => {
        onStatusChange(task.id, NEXT_STATUS_MAP[task.status])
    }

    const deleteTaskHandler = (id: string) => {
        onDelete(id)
        showToast('Task deleted.', 'info')
    }

    return (
        <div className="card mb-2">
            <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                    <h5 className="mb-1">{task.title}</h5>
                    {
                        task.description && (
                            <p className="mb-2 text-muted">{task.description}</p>
                        )
                    }
                    <TaskStatusBadge status={task.status} />
                </div>

                <div className="d-flex gap-2">
                    <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => onEdit(task)}
                    >
                        Edit
                    </button>

                    <button
                        className="btn btn-sm btn-outline-success"
                        onClick={handleNextStatus}
                    >
                        Next
                    </button>

                    <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteTaskHandler(task.id)}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TaskItem;