<script setup lang="ts">
import { useMutation, useQuery } from '@vue/apollo-composable';
import { TODOS } from './graphql/queries';
import Card from './components/Card.vue';
import { TODOS_ADD, TODOS_REMOVE } from './graphql/mutations';
import { computed, ref } from 'vue';

const { result, loading, error } = useQuery(TODOS);
const todos = computed(() => result.value?.todos || []);

const todoMessage = ref('New TODO');

const { mutate: addTodo } = useMutation(TODOS_ADD, {
  update: (cache, { data }) => {
    const { create } = data;
    const dataInStore: any = cache.readQuery({ query: TODOS });
    cache.writeQuery({
      query: TODOS,
      data: {
        ...dataInStore,
        todos: [
          ...dataInStore.todos,
          create,
        ]
      },
    });
  },
});

const { mutate: removeTodo } = useMutation(TODOS_REMOVE, {
  update: (cache, { data }) => {
    const { remove } = data;
    const dataInStore: any = cache.readQuery({ query: TODOS });
    cache.writeQuery({
      query: TODOS,
      data: {
        ...dataInStore,
        todos: [
          ...dataInStore.todos.filter((todo: any) => todo.id !== remove.id),
        ],
      },
    });
    cache.gc();
  },
});

const onAddTodo = () => {
  addTodo({
    createInput: { description: todoMessage.value }
  });
}

const onRemoveTodo = (id: number) => {
  console.log(id);
  removeTodo({ removeInput: id });
}

</script>

<template>
  <h1>TO-DO's list</h1>
  <div class="layout">
    <div class="card-container">
      <p v-if="loading">loading...</p>
      <p v-if="error">{{ error.message }}</p>
      <Card v-else v-for="todo in todos" :key="todo.id" :id="todo.id" :description="todo.description" :done="todo.done"
        @remove="onRemoveTodo" />
    </div>
    <div class="card-actions">
      <button @click="onAddTodo"><span>+</span> add</button>
    </div>
  </div>
</template>

<style scoped>
.card-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.layout {
  display: flex;
  column-gap: 4rem;
}

.card-actions {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

button {
  display: flex;
  flex-direction: column;
  font-weight: lighter;
  letter-spacing: 2px;
  text-transform: capitalize;
}

button span {
  font-size: 2rem;
}
</style>
