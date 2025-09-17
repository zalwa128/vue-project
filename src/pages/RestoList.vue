<template>
  <div class="resto-list">
    <div
      v-for="resto in filteredRestos"
      :key="resto.id"
      class="resto-card"
      @click="goToDetail(resto.id)"
    >
      <!-- Foto resto -->
      <img :src="resto.picture" :alt="resto.name" class="resto-img" />

      <!-- Info resto -->
      <div class="resto-info">
        <!-- Nama resto + lokasi -->
        <h3>{{ resto.name }}</h3>
        <p class="location">{{ resto.location || "Cimahi" }}</p>

        <!-- Rating, ongkir, min order -->
        <div class="meta">
          <span>⭐ {{ resto.rating }}</span>
          <span>🚚 Ongkir {{ resto.deliveryFee || "12rb" }}</span>
          <span>💰 Min. {{ resto.minOrder || "20rb" }}</span>
        </div>

        <!-- Estimasi waktu -->
        <p class="details">
          ⏱️ {{ resto.timeEstimate || "20-30 min" }}
        </p>

        <!-- Diskon kalau ada -->
        <p v-if="resto.discount" class="discount">
          🎉 Diskon {{ resto.discount }}
        </p>
      </div>
    </div>

    <div v-if="!filteredRestos.length" class="empty">
      Tidak ada restoran ditemukan 🍽️
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue"
import { useStore } from "@/stores/useStore"
import { useRouter } from "vue-router"

const props = defineProps({
  category: String,
  search: String
})

const store = useStore()
const router = useRouter()

// filter resto sesuai kategori + search
const filteredRestos = computed(() => {
  let restos = store.restaurants

  if (props.category && props.category !== "All") {
    restos = restos.filter(
      (r) => r.category.toLowerCase() === props.category.toLowerCase()
    )
  }

  if (props.search && props.search.trim() !== "") {
    const q = props.search.toLowerCase()
    restos = restos.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.menu.some((m) => m.name.toLowerCase().includes(q))
    )
  }

  return restos
})

const goToDetail = (id) => {
  router.push(`/restaurant/${id}`)
}
</script>

<style scoped>
.resto-list {
  padding: 1rem;
  display: grid;
  gap: 1rem;
}

.resto-card {
  display: flex;
  gap: 1rem;
  background: #fff;
  border: 1px solid #eee;
  padding: 0.8rem;
  border-radius: 12px;
  cursor: pointer;
  transition: box-shadow 0.2s, transform 0.1s;
}

.resto-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.resto-img {
  width: 90px;
  height: 90px;
  border-radius: 10px;
  object-fit: cover;
}

.resto-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.resto-info h3 {
  font-size: 1.05rem;
  margin: 0 0 2px;
  font-weight: bold;
}

.location {
  font-size: 0.8rem;
  color: #777;
  margin-bottom: 4px;
}

.meta {
  display: flex;
  gap: 0.8rem;
  font-size: 0.8rem;
  color: #444;
  margin-bottom: 4px;
}

.details {
  font-size: 0.8rem;
  color: #555;
  margin-bottom: 4px;
}

.discount {
  font-size: 0.8rem;
  color: #d63031;
  font-weight: bold;
  background: #ffecec;
  padding: 2px 6px;
  border-radius: 6px;
  display: inline-block;
  width: fit-content;
}

.empty {
  text-align: center;
  color: #888;
  padding: 2rem 0;
}
</style>
