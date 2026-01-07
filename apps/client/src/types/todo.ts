export interface Todo {
    id: number;
    description: string;
    done: boolean;
}

export interface TodoStats {
    completed: number;
    pending: number;
    total: number;
    todos: Todo[];
}

export type TodoInput = {
    todos: Todo[];
}