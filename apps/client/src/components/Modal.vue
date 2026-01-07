<template>
    <Teleport to="body">
        <Transition name="modal" @after-enter="onAfterEnter">
            <div v-if="show" class="modal-overlay" @click.self="onClose">
                <div class="modal-container">
                    <div class="modal-header">
                        <h3>{{ title }}</h3>
                        <button class="modal-close" @click="onClose">&times;</button>
                    </div>
                    <div class="modal-body" ref="modalBody">
                        <slot />
                    </div>
                    <div v-if="$slots.error" class="modal-error">
                        <slot name="error" />
                    </div>
                    <div v-if="$slots.footer" class="modal-footer">
                        <slot name="footer" />
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Props {
    show: boolean;
    title?: string;
}

interface Emits {
    (e: 'close'): void;
}

withDefaults(defineProps<Props>(), {
    title: ''
});

const emit = defineEmits<Emits>();

const modalBody = ref<HTMLElement | null>(null);

const onAfterEnter = () => {
    const input = modalBody.value?.querySelector('[autofocus]') as HTMLElement;
    input?.focus();
};

const onClose = () => emit('close');
</script>

<style scoped>
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    backdrop-filter: blur(4px);
}

.modal-container {
    background: linear-gradient(145deg, #2a2a2a, #383838);
    border-radius: 12px;
    min-width: 300px;
    max-width: 90%;
    max-height: 90vh;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    border: 1px solid #444;
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1rem;
    border-bottom: 1px solid #444;
}

.modal-error {
    padding: 0rem 1rem 1rem;
    color: #ff4d4d;
    text-align: center;
    font-size: 0.9rem;
}

.modal-header h3 {
    margin: 0;
    font-size: 1rem;
}

.modal-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #888;
    padding: 0;
    line-height: 1;
    transition: color 0.2s ease;
}

.modal-close:hover {
    color: #fff;
}

.modal-body {
    padding: 1rem;
}

.modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border-top: 1px solid #444;
}

/* Transitions */
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
    opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
    transition: transform 0.3s ease;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
    transform: scale(0.9) translateY(-20px);
}
</style>
