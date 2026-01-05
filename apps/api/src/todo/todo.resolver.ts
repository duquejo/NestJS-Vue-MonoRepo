import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Todo } from './entity/todo.entity';
import { TodoService } from './todo.service';
import { CreateInput, UpdateInput } from './dto/inputs';
import { Status } from './dto/args';
import { Aggregations } from './types/aggregations.type';

@Resolver(() => Todo)
export class TodoResolver {
    constructor(private readonly todoService: TodoService) { }

    @Query(() => [Todo], {
        name: 'todos',
        description: 'Retrieve a list of all todo items'
    })
    findAll(
        @Args() statusArgs: Status
    ): Todo[] {
        return this.todoService.findAll(statusArgs);
    }

    @Query(() => Todo, {
        name: 'todo',
        description: 'Retrieve a single todo item by its ID'
    })
    findOne(
        @Args('id', { type: () => Int }) id: number
    ): Todo {
        return this.todoService.findOne(id);
    }

    @Mutation(() => Todo, {
        name: 'create',
        description: 'Create a new todo item'
    })
    create(
        @Args('createInput') createInput: CreateInput
    ) {
        return this.todoService.create(createInput);
    }

    @Mutation(() => Todo, {
        name: 'update',
        description: 'Update an existing todo item'
    })
    update(
        @Args('updateInput') updateInput: UpdateInput
    ) {
        return this.todoService.update(updateInput.id, updateInput);
    }

    @Mutation(() => Boolean, {
        name: 'remove',
        description: 'Remove a todo item by its ID'
    })
    remove(
        @Args('id', { type: () => Int }) id: number
    ) {
        return this.todoService.delete(id);
    }

    /**
     * Aggregations
     */
    @Query(() => Int, {
        name: 'total',
        description: 'Get the total count of todo items'
    })
    total(): number {
        return this.todoService.total;
    }

    @Query(() => Int, {
        name: 'completed',
        description: 'Get the count of completed todo items'
    })
    completed(): number {
        return this.todoService.completed;
    }

    @Query(() => Int, {
        name: 'pending',
        description: 'Get the count of pending todo items'
    })
    pending(): number {
        return this.todoService.pending;
    }

    @Query(() => Aggregations)
    aggregations(): Aggregations {
        return {
            completed: this.todoService.completed,
            pending: this.todoService.pending,
            total: this.todoService.total,
            totalCompletedTodos: this.todoService.total
        }
    }
}
