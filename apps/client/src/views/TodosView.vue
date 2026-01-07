<template>
    <div class="layout">
        <div class="card-container">
            <template v-if="loading">
                <CardSkeleton v-for="n in skeletonCount()" :key="n" />
            </template>
            <template v-else-if="error">
                <p>{{ error.message }}</p>
            </template>
            <template v-else>
                <Card v-for="todo in todos" :key="todo.id" :id="todo.id" :description="todo.description"
                    :done="todo.done" @click="onToggleTodo" @auxclick="onRemoveTodo" />
            </template>
        </div>
        <div class="card-actions">
            <button @click="openModal"><span>+</span> add</button>
        </div>
    </div>

    <Modal :show="showModal" @close="closeModal"
        :title="newTodo.length === 0 ? 'New card' : `New &quot;${newTodo}&quot;`">
        <template #error v-if="addError">
            {{ addError.message }}
        </template>
        <template #default>
            <div class="inline-input">
                <span>Description</span>
                <input type="text" v-model="newTodo" placeholder="Learn a new framework" @keydown.enter="onAddTodo"
                    autofocus />
            </div>
        </template>
        <template #footer>
            <button @click="closeModal">Close</button>
            <button class="success" @click="onAddTodo">Confirm</button>
        </template>
    </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useTodos } from '../composables/useTodos';
import Card from '../components/Card.vue';
import Modal from '../components/Modal.vue';
import CardSkeleton from '../components/CardSkeleton.vue';

const { todos, loading, error, addTodo, removeTodo, addError, updateTodo } = useTodos();

const newTodo = ref<string>('');
const showModal = ref<boolean>(false);

const onAddTodo = () => addTodo({
    createInput: {
        description: newTodo.value
    }
}).then(() => {
    showModal.value = false;
    newTodo.value = '';
});

const onToggleTodo = (id: number) => {
    const todo = todos.value.find((todo: any) => todo.id === id);
    if (todo) {
        updateTodo({
            updateInput: {
                id,
                done: !todo.done
            }
        });
    }
}

const onRemoveTodo = (id: number) => removeTodo({ removeInput: id });
const skeletonCount = () => Math.floor(Math.random() * 6) + 5;

const openModal = () => showModal.value = true;

const closeModal = () => {
    newTodo.value = '';
    showModal.value = false;
}
</script>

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
    transition: color 0.3s ease, background-color 0.3s ease;
}

button.success {
    background-color: #009c5b;
    color: #FFF;
}

button.success:hover {
    background-color: #00ff9550;
}

button span {
    font-size: 2rem;
}

.inline-input {
    display: flex;
    gap: 1rem;
    align-items: center;
}

.inline-input span {
    flex-grow: 0;
    font-size: 0.9rem;
}

.inline-input input {
    padding: 0.5rem;
    border-radius: 8px;
    border: 1px solid #555;
    background-color: #222;
    color: #fff;
    flex-grow: 1;
}
</style>
