<template>
  <div class="resto-card" @click="goToDetail">
    <!-- Gambar Restoran -->
    <img :src="resto.image" :alt="resto.name" class="resto-img" />

    <!-- Info Restoran -->
    <div class="resto-info">
      <h3>{{ resto.name }}</h3>
      <p class="categories">{{ resto.categories.join(" • ") }}</p>
      <p class="rating">⭐ {{ resto.rating }} • ⏱ {{ resto.deliveryTime }} mnt</p>
      <p class="address">{{ resto.address }}</p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router"

const props = defineProps({
  resto: {
    type: Object,
    required: true
  }
})

const router = useRouter()

function goToDetail() {
  router.push(`/restaurant/${props.resto.id}`)
}
</script>

<style scoped>
.resto-card {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #eee;
  border-radius: 10px;
  background: white;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}
.resto-card:hover {
  transform: scale(1.02);
  box-shadow: 0px 4px 12px rgba(0,0,0,0.1);
}
.resto-img {
  width: 100px;
  height: 100px;
  border-radius: 10px;
  object-fit: cover;
}
.resto-info {
  flex: 1;
}
h3 {
  margin: 0;
  font-size: 1.2rem;
}
.categories {
  color: #666;
  font-size: 0.9rem;
  margin: 0.2rem 0;
}
.rating {
  color: #333;
  font-size: 0.9rem;
}
.address {
  color: #999;
  font-size: 0.8rem;
}
</style>
