<template>
  <div
    class="bad-component"
    style="margin-top: 2000px;"
  >
    <h2>⚠️ Performance Test Component (10,000 Hello Worlds)</h2>
    <div class="hello-worlds">
      <div
        v-for="i in 100000"
        :key="i"
        class="hello-item"
      >
        Hello World {{ i }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Simple component with no complex logic
</script>

<style scoped>
.bad-component {
  padding: 20px;
  background-color: #fff3e0;
  border: 2px solid #ff9800;
  border-radius: 8px;
  margin: 20px 0;
}

.bad-component h2 {
  color: #f57c00;
  margin-top: 0;
}

.hello-worlds {
  max-height: 60vh;
  overflow-y: auto;
  padding: 10px;
  background-color: #fafafa;
  border-radius: 4px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 5px;
}

.hello-item {
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px;
  font-size: 0.9em;
  text-align: center;
  transition: background-color 0.2s;
}

.hello-item:hover {
  background-color: #f0f0f0;
}
</style>