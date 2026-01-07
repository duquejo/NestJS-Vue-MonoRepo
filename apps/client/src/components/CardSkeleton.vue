<template>
    <div class="card-skeleton">
        <div class="skeleton-large"></div>
        <div class="skeleton-medium"></div>
        <div class="skeleton-large"></div>
    </div>
</template>

<style scoped>
.card-skeleton {
    background: linear-gradient(145deg, #2a2a2a, #383838);
    cursor: progress;
    border-radius: 12px;
    padding: 1rem;
    text-align: center;
    width: 150px;
    height: 150px;
    gap: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border: 2px solid #444;
}

.skeleton-large,
.skeleton-medium {
    background: linear-gradient(90deg, #333 25%, #444 50%, #333 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 4px;
}

.skeleton-large {
    height: 1.5rem;
    width: 80%;
    margin: 0 auto 1rem;
}

.skeleton-medium {
    height: 1rem;
    width: 60%;
    margin: 0 auto;
}
</style>
