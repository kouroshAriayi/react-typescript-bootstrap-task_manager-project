import type React from "react";
import { TaskStatus } from "../../types/task.types";

interface TaskFilterProps {
    selectedStatus: TaskStatus | 'All';
    onChange: (status: TaskStatus | 'All') => void;
}

const TaskFilter: React.FC<TaskFilterProps> = ({ selectedStatus, onChange }) => {
    return (
        <div className="mb-3 d-flex gap-2">
            <button
                className={`btn btn-sm ${selectedStatus === 'All' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => onChange('All')}
            >
                All
            </button>

            {
                Object.values(TaskStatus).map(status => (
                    <button
                        key={status}
                        className={`btn btn-sm ${selectedStatus === status ? 'btn-primary' : 'btn-outline-primary'
                            }`}
                        onClick={() => onChange(status as TaskStatus | 'All')}
                    >
                        {status}
                    </button>
                ))
            }
        </div>
    )
}

export default TaskFilter;