<template>
    <div>
        <!-- This is not synced until the user refreshes their browser -->
        <strong>Remote statistics</strong>
        <ul>
            <li><strong>Total:</strong> {{ total }}</li>
            <li><strong>Completed:</strong> {{ completed }}</li>
            <li><strong>Pending:</strong> {{ pending }}</li>
        </ul>
    </div>
</template>

<script setup lang="ts">
interface Props {
    total: number | undefined;
    completed: number | undefined;
    pending: number | undefined;
}

withDefaults(defineProps<Props>(), {
    total: 0,
    completed: 0,
    pending: 0
});
</script>

<style scoped>
li {
    text-align: justify;
}
</style>