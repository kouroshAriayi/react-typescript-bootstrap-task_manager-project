import type React from "react";
import { taskReducer, type TaskAction, type TaskState } from "../reducers/taskReducer";
import { createContext, useContext, useReducer } from "react";

// نوع Context
interface TaskContextType {
    state: TaskState;
    dispatch: React.Dispatch<TaskAction>;
}

// مقدار اولیه
const initialState: TaskState = {
    tasks: [],
};

// ایجاد context
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// provider
export const TaskProvider = ({children}: {children: React.ReactNode}) => {
    const [state, dispatch] = useReducer(taskReducer, initialState);

    return (
        <TaskContext.Provider value={{state, dispatch}}>
            {children}
        </TaskContext.Provider>
    )
}

// Custom Hook برای راحتی استفاده در کامپوننت‌ها
export const useTask = (): TaskContextType => {
    const context = useContext(TaskContext);
    if(!context) {
        throw new Error('useTask must be used within a TaskProvider')
    }

    return context;
}