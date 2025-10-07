<script setup lang="ts">
import BadComponent from "./components/BadComponent.vue";
import DomainList from "./components/DomainList.vue";
</script>

<template>
  <div>
    <h1>Domains</h1>
    <DomainList />
  </div>

  <div>
    <BadComponent />
  </div>
</template>

<style scoped></style>
