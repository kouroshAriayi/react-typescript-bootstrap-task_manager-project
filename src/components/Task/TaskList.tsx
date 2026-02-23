import type React from "react";
import type { Task, TaskStatus } from "../../types/task.types";
import TaskItem from "./TaskItem";

interface TaskListProps {
    tasks: Task[];
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
    onStatusChange: (id: string, status: TaskStatus) => void;
}

const TaskList: React.FC<TaskListProps> = ({
    tasks,
    onEdit,
    onDelete,
    onStatusChange
}) => {
    if (tasks.length === 0) {
        return <p className="text-muted">No tasks found.</p>
    }


    return (
        <div>
            {
                tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onStatusChange={onStatusChange}
                    />
                ))
            }
        </div>
    )
}

export default TaskList;