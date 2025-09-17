<template>
  <div class="reviews-page">
    <h2>📝 Semua Review</h2>

    <div v-if="store.reviews.length === 0">
      <p>Belum ada review.</p>
    </div>

    <div v-else class="review-list">
      <div v-for="(rev, i) in store.reviews" :key="i" class="review-card">
        <p><b>{{ rev.user || "Anonim" }}</b> ({{ rev.date }})</p>

        <div v-if="rev.type === 'item'">
          <p>Item: {{ rev.itemName }}</p>
          <p>⭐ {{ rev.rating }}</p>
          <p>Komentar: {{ rev.comment }}</p>
        </div>

        <div v-else-if="rev.type === 'restaurant'">
          <p>Restoran: {{ rev.restaurant }}</p>
          <p>⭐ {{ rev.rating }}</p>
          <p v-if="rev.comment">Komentar: {{ rev.comment }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useStore } from "@/stores/useStore"

const store = useStore()
</script>

<style scoped>
.reviews-page {
  padding: 1rem;
}
.review-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.review-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}
</style>
