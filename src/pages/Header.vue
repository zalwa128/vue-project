<template>
  <header class="header">
    <h2>{{ title }}</h2>
    <div class="icons">
      <span class="icon" @click="onNotification">🔔</span>
      <span class="icon" @click="onWishlist">❤️</span>
    </div>
  </header>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  title: { type: String, default: 'Foodies' }
})

const emit = defineEmits(['notification', 'wishlist'])

const onNotification = () => emit('notification')
const onWishlist = () => emit('wishlist')
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  font-size: 22px;
  font-weight: bold;
  border-bottom: 1px solid #ddd;
}

.icons {
  display: flex;
  gap: 15px;
}

.icon {
  font-size: 22px;
  cursor: pointer;
  transition: transform 0.2s;
}

.icon:hover {
  transform: scale(1.2);
}
</style>


