import { computed } from "vue";
import { useMutation, useQuery } from '@vue/apollo-composable';
import { TODOS } from "../graphql/queries";
import { TODOS_ADD, TODOS_REMOVE, TODOS_UPDATE } from "../graphql/mutations";

export const useTodos = () => {
    const { result, loading, error } = useQuery(TODOS);
    const todos = computed(() => result.value?.todos || []);

    const { mutate: addTodo, error: addError } = useMutation(TODOS_ADD, {
        update: (cache, { data }) => {
            const { create } = data;
            const dataInStore: any = cache.readQuery({ query: TODOS });
            cache.writeQuery({
                query: TODOS,
                data: {
                    ...dataInStore,
                    todos: [...dataInStore.todos, create]
                },
            });
        },
    });

    const { mutate: removeTodo, error: removeError } = useMutation(TODOS_REMOVE, {
        update: (cache, { data }) => {
            const { remove } = data;
            const dataInStore: any = cache.readQuery({ query: TODOS });
            cache.writeQuery({
                query: TODOS,
                data: {
                    ...dataInStore,
                    todos: [
                        ...dataInStore.todos.filter(
                            (todo: any) =>
                                todo.id !== remove.id),
                    ],
                },
            });
        },
    });

    const { mutate: updateTodo } = useMutation(TODOS_UPDATE);

    return {
        todos,
        loading,
        error,

        addError,
        removeError,

        addTodo,
        removeTodo,

        updateTodo,
    };
}