import type { Todo, TodoInput, TodoStats } from "../types/todo";
import { useMutation, useQuery } from '@vue/apollo-composable';
import { TODOS, TODOS_AGGREGATION_STATS } from "../graphql/queries";
import { TODOS_ADD, TODOS_REMOVE, TODOS_UPDATE } from "../graphql/mutations";

export const useTodos = () => {
    const { result, loading, error } = useQuery<TodoStats>(TODOS_AGGREGATION_STATS);

    const { mutate: addTodo, error: addError } = useMutation(TODOS_ADD, {
        update: (cache, { data }) => {
            const dataInStore = cache.readQuery<TodoInput>({ query: TODOS }) || { todos: [] };
            const addedTodos = [...dataInStore.todos, data.create];
            cache.writeQuery({
                query: TODOS,
                data: {
                    ...dataInStore,
                    todos: [...addedTodos],
                },
            });
        },
        // // Additional option: refetch queries after mutation 
        // refetchQueries: [
        //     { query: TODOS },
        //     { query: TODOS_AGGREGATION_STATS }
        // ],
        // awaitRefetchQueries: true,
    });

    const { mutate: removeTodo, error: removeError } = useMutation(TODOS_REMOVE, {
        update: (cache, { data }) => {
            const dataInStore = cache.readQuery<TodoInput>({ query: TODOS }) || { todos: [] };
            const filteredTodos = dataInStore.todos.filter((todo: Todo) => todo.id !== data.remove.id);
            cache.writeQuery({
                query: TODOS,
                data: {
                    ...dataInStore,
                    todos: [...filteredTodos],
                },
            });
        },
    });

    const { mutate: updateTodo } = useMutation(TODOS_UPDATE);

    return {
        result,
        loading,
        error,

        addError,
        removeError,

        addTodo,
        removeTodo,
        updateTodo,
    };
}