export const TaskStatus = {
    Todo: 'Todo',
    Doing: 'Doing',
    Done: 'Done'
} as const;

export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus]

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    createdAt: Date;
}