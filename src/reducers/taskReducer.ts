import type { Task, TaskStatus } from "../types/task.types";

export type TaskAction =
    | { type: 'ADD_TASK'; payload: Task }
    | { type: 'EDIT_TASK'; payload: Task }
    | { type: 'DELETE_TASK'; payload: { id: string } }
    | { type: 'CHANGE_STATUS'; payload: { id: string; status: TaskStatus } };

export interface TaskState {
    tasks: Task[];
}

export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case 'ADD_TASK':
            if (state.tasks.some(t => t.id === action.payload.id)) {
                return state;
            }
            return { ...state, tasks: [...state.tasks, action.payload] };

        case 'EDIT_TASK':
            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === action.payload.id ? { ...task, ...action.payload } : task
                ),
            };

        case 'DELETE_TASK':
            return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload.id) };

        case 'CHANGE_STATUS':
            return {
                ...state,
                tasks: state.tasks.map(t =>
                    t.id === action.payload.id ? { ...t, status: action.payload.status } : t
                ),
            };

        default:
            return state;
    }
}