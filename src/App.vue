<script setup>
import BottomNav from './components/BottomNav.vue'
import { useRoute } from 'vue-router'
import { useStore } from './stores/useStore'

const route = useRoute()
const store = useStore()
</script>

<template>
  <router-view />
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f5f5f5;
}
</style>
