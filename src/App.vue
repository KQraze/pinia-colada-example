<script setup>
import { BasicUsage, AdvancedUsage } from "@/components";
</script>

<template>
  <div class="app">
    <BasicUsage />
    <div class="app-separator" />
    <AdvancedUsage />
  </div>
</template>

<style scoped>
.app {
  flex: 1;
  display: grid;
  min-width: 100%;
  grid-template-columns: 1fr auto 1fr;
}

.app-separator {
  width: 2px;
  height: 100%;
  background-color: #878787;
}
</style>
