import type React from "react";
import type { Task, TaskStatus } from "../../types/task.types";
import { useEffect, useState } from "react";
import Modal from "./Modal.tsx";
import { useToast } from "../../context/ToastContext.tsx";

interface TaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (task: Task) => void;
    initialTask?: Task | null;
    tasks: Task[]
}

const TaskModal: React.FC<TaskModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    initialTask,
    tasks
}) => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [status, setStatus] = useState<TaskStatus>('Todo')
    const { showToast } = useToast()

    useEffect(() => {
        if (initialTask) {
            setTitle(initialTask.title)
            setDescription(initialTask.description ?? '')
            setStatus(initialTask.status)
        } else {
            setTitle('')
            setDescription('')
            setStatus('Todo')
        }
    }, [initialTask, isOpen])

    const handleSubmit = () => {
        if (!title.trim()) {
            showToast('Task title is empty!!!', 'error')
            return;
        };

        const normalizedTitle = title.trim().toLowerCase();
        const isEdit = Boolean(initialTask);

        if (initialTask) {
            const hasDuplicateTitle = tasks.some(task => (
                task.id !== initialTask.id && task.title.trim().toLocaleLowerCase() === normalizedTitle
            ));

            if (hasDuplicateTitle) {
                showToast('Another task already has this title!', 'error');
                return;
            }
        }

        const task: Task = {
            id: initialTask?.id ?? crypto.randomUUID(),
            title,
            description,
            status,
            createdAt: initialTask?.createdAt ?? new Date()
        };

        onSubmit(task);
        showToast(isEdit ? 'Task edited' : 'Task addedd', isEdit ? 'info' : 'success')
        onClose();
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={initialTask ? 'Edit Task' : 'Add Task'}
        >
            <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                    className="form-control"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                    className="form-select"
                    value={status}
                    onChange={e => setStatus(e.target.value as TaskStatus)}
                >
                    <option value="Todo">Todo</option>
                    <option value="Doing">Doing</option>
                    <option value="Done">Done</option>
                </select>
            </div>

            <div className="d-flex justify-content-end gap-2">
                <button className="btn btn-secondary" onClick={onClose}>
                    cancel
                </button>
                <button className="btn btn-primary" onClick={handleSubmit}>
                    save
                </button>
            </div>
        </Modal>
    )
}

export default TaskModal;