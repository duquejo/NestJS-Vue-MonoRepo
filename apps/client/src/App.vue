<script setup lang="ts">
const onClick = async () => {
  const response = await fetch('/api');
  const data = await response.text();
  console.log(data);
};
</script>

<template>
  <div>
    <button @click="onClick">Click me</button>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
