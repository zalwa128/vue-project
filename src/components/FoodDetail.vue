<template>
  <div class="overlay" @click.self="$emit('close')">
    <div class="food-detail">
      <div class="header">
        <span class="drag-bar"></span>
      </div>
      <img :src="food.image" class="food-img" />

      <!-- Nama & Harga -->
      <h2>{{ food.name }}</h2>
      <p class="price">{{ formatRupiah(food.price) }}</p>

      <div class="rating">
        <span 
          v-for="i in 5" 
          :key="i"
          class="star"
          :class="{ filled: i <= Math.round(averageRating) }"
        >★</span>
        <span v-if="averageRating === 0">Belum ada review</span>
        <span v-else>({{ averageRating.toFixed(1) }})</span>
      </div>

      <!-- List Review -->
      <div class="reviews">
        <h3>Ulasan</h3>
        <div v-if="foodReviews.length === 0" class="no-review">Belum ada review</div>
        <div v-for="(r, idx) in foodReviews" :key="idx" class="review">
          <p class="review-user">⭐ {{ r.rating }} - {{ r.username }}</p>
          <p class="review-comment">{{ r.comment }}</p>
          <small class="review-date">{{ r.date }}</small>
        </div>
      </div>

      <!-- Form Tambah Review -->
      <div class="add-review">
        <h3>Tulis Review</h3>
        <div v-if="canReview">
          <input 
            type="number" 
            min="1" 
            max="5" 
            v-model.number="newRating" 
            placeholder="Rating (1-5)" 
          />
          <textarea 
            v-model="newComment" 
            placeholder="Tulis komentar kamu..."
          ></textarea>
          <button @click="submitReview">Kirim Review</button>
        </div>
        <div v-else class="cant-review">
          ❌ Kamu harus beli dulu makanan ini sebelum bisa kasih review.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import { useStore } from "@/stores/useStore"

const props = defineProps({ food: Object })
const store = useStore()

const newRating = ref(5)
const newComment = ref("")

// Ambil review sesuai makanan
const foodReviews = computed(() => 
  store.reviews.filter(r => r.foodId === props.food.id)
)

// Hitung rata-rata rating
const averageRating = computed(() => {
  if (foodReviews.value.length === 0) return 0
  const total = foodReviews.value.reduce((sum, r) => sum + r.rating, 0)
  return total / foodReviews.value.length
})

// Cek apakah user boleh review (harus pernah beli makanan ini)
const canReview = computed(() => {
  if (!store.user) return false
  return store.hasPurchased(props.food.id, store.user.username)
})

// Kirim review baru
const submitReview = () => {
  if (!newComment.value || newRating.value < 1 || newRating.value > 5) {
    alert("Isi rating 1–5 dan komentar!")
    return
  }
  const username = store.user?.username || "Guest"
  store.addReview(props.food.id, username, newRating.value, newComment.value)
  newRating.value = 5
  newComment.value = ""
}
 
// Format rupiah
const formatRupiah = (number) => {
  if (!number && number !== 0) return "Rp 0"
  return new Intl.NumberFormat("id-ID", { 
    style: "currency", 
    currency: "IDR", 
    minimumFractionDigits: 0 
  }).format(number)
}
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 2000;
}
.food-detail {
  background: white;
  width: 100%;
  max-height: 85vh;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  padding: 16px;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
}
.header { display: flex; justify-content: center; margin-bottom: 10px; }
.drag-bar { width: 40px; height: 5px; background: #ccc; border-radius: 3px; }
@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
.food-img { width: 100%; max-height: 180px; object-fit: cover; border-radius: 12px; margin-bottom: 10px; }
.price { font-weight: bold; margin: 8px 0; }
.rating { margin: 8px 0; font-size: 20px; color: #ddd; }
.star { margin-right: 2px; }
.star.filled { color: gold; }
.reviews { margin-top: 10px; }
.review { background: #f9f9f9; padding: 8px; border-radius: 6px; margin-bottom: 6px; }
.review-user { font-weight: bold; }
.review-comment { margin: 2px 0; }
.no-review { color: #999; font-style: italic; }
.add-review { margin-top: 15px; display: flex; flex-direction: column; gap: 8px; }
.add-review input, .add-review textarea {
  padding: 8px; border: 1px solid #ccc; border-radius: 6px; font-size: 14px;
}
.add-review textarea { resize: none; min-height: 60px; }
.add-review button {
  background: #28a745; color: white; border: none; border-radius: 6px; padding: 8px; cursor: pointer;
}
.cant-review {
  background: #ffeaea; color: #d00; padding: 10px; border-radius: 6px; text-align: center;
}
</style>
