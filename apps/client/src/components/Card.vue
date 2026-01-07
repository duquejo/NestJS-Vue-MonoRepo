<template>
    <div class="card effect fadeIn" :class="todoStatus" tabindex="0" @click="onClick" @auxclick="onAuxClick"
        @contextmenu.prevent>
        <h2>{{ description }}</h2>
        <small>Status: <span>{{ todoStatus }}</span></small>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
    id: number;
    description: string;
    done: boolean;
}

interface Emits {
    (e: 'click', id: number): void;
    (e: 'auxclick', id: number): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const todoStatus = computed(() => props.done ? 'done' : 'pending');

const onClick = () => emit('click', props.id);
const onAuxClick = (e: MouseEvent) => {
    e.preventDefault();
    emit('auxclick', props.id)
};
</script>

<style scoped>
.card {
    background-color: #333;
    border-radius: 12px;
    font-size: 1rem;
    transition: all 0.3s ease;
    text-align: center;
    padding: 1rem;
    position: relative;
    overflow: hidden;
    cursor: pointer;
}

.card::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    top: -100%;
    left: -100%;
    transition: all 0.5s ease;
}

.card:hover::before {
    top: 100%;
    left: 100%;
}

.effect {
    background: linear-gradient(145deg, #2a2a2a, #383838);
}

.pending {
    border: 2px solid #cddc39;
}

.pending:hover {
    box-shadow: 5px 5px 0 #cddc3950;
}

.done {
    border: 2px solid #00ff95;
}

.done:hover {
    box-shadow: 5px 5px 0 #00ff9550;
}

.effect:hover {
    transform: scale(1.05);
}

p {
    display: flex;
    flex-direction: column;
}

span {
    font-weight: bold;
    text-transform: capitalize;
}
</style>