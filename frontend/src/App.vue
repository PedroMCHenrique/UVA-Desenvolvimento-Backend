<template>
  <div>
    <NavBar />
    <main class="container py-6">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>
