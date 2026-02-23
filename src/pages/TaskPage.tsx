import type React from "react";
import { useTask } from "../context/TaskContext";
import { useMemo, useState } from "react";
import { TaskStatus, type Task } from "../types/task.types";
import TaskFilter from "../components/Filter/TaskFilter";
import TaskList from "../components/Task/TaskList";
import TaskModal from "../components/Modal/TaskModal";

const TaskPage: React.FC = () => {
    const { state, dispatch } = useTask();
    const [selectedStatus, setSelectedStatus] = useState<TaskStatus | 'All'>('All');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const filteredTasks = useMemo(() => {
        if (selectedStatus === 'All') {
            return state.tasks
        }

        return state.tasks.filter(task => task.status === selectedStatus)
    }, [state.tasks, selectedStatus])

    const handleAdd = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const handleEdit = (task: Task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const handleSubmit = (task: Task) => {
        dispatch({
            type: editingTask ? "EDIT_TASK" : "ADD_TASK",
            payload: task,
        });
    };

    const handleDelete = (id: string) => {
        dispatch({ type: 'DELETE_TASK', payload: { id } })
    }

    const handleStatusChange = (id: string, status: TaskStatus) => {
        dispatch({
            type: 'CHANGE_STATUS',
            payload: { id, status }
        })
    }

    return (
        <div className="container mt-5">
            <div className="content shadow-sm p-2 rounded d-flex flex-column justify-content-center align-items-center mb-4">
                <h2 className="mb-3">Task Manager</h2>

                <TaskFilter
                    selectedStatus={selectedStatus}
                    onChange={setSelectedStatus}
                />

                <button className="btn btn-primary mb-3" onClick={handleAdd}>
                    Add Task
                </button>
            </div>

            <TaskList
                tasks={filteredTasks}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
            />

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmit}
                initialTask={editingTask}
                tasks={state.tasks}
            />
        </div>
    )
}

export default TaskPage;