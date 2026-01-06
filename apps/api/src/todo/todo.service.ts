import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './entity/todo.entity';
import type { CreateInput, UpdateInput } from './dto/inputs';
import { Status } from './dto/args/status.args';

@Injectable()
export class TodoService {
    private todos: Todo[] = [
        { id: 1, description: 'Learn NestJS', done: false },
        { id: 2, description: 'Build a GraphQL API', done: false },
        { id: 3, description: 'Write unit tests', done: false },
        { id: 4, description: 'Deploy to production', done: true },
        { id: 5, description: 'Monitor application', done: false },
    ];

    get total(): number {
        return this.todos.length;
    }

    get completed(): number {
        return this.todos.filter(todo => todo.done).length;
    }

    get pending(): number {
        return this.todos.filter(todo => !todo.done).length;
    }

    findAll(statusArgs: Status): Todo[] {
        const { status } = statusArgs;
        if (status !== undefined) {
            return this.todos.filter(todo => todo.done === status);
        }
        return this.todos;
    }

    findOne(id: number): Todo {
        const todo = this.todos.find(todo => todo.id === id);
        if (!todo) {
            throw new NotFoundException(`Todo with ID ${id} not found`);
        }
        return todo;
    }

    create(createInput: CreateInput): Todo {
        const newTodo = new Todo();
        newTodo.description = createInput.description;
        newTodo.done = false;
        newTodo.id = Math.max(...this.todos.map(todo => todo.id), 0) + 1;
        this.todos.push(newTodo);
        return newTodo;
    }

    update(id: number, updateInput: UpdateInput): Todo {
        const { description, done } = updateInput;

        const todoToUpdate = this.findOne(id);

        if (description) todoToUpdate.description = description;
        if (done !== undefined) todoToUpdate.done = done;

        this.todos = this.todos.map(todo =>
            todo.id === id ? todoToUpdate : todo
        );
        return todoToUpdate;
    }

    delete(id: number): Todo {
        const todoToRemove = this.findOne(id);
        this.todos = this.todos.filter(t => t.id !== id);
        return todoToRemove;
    }
}
