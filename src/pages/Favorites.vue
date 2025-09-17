<template>
  <div class="favorites-page">
    <!-- Header -->
    <div class="header">
      <button class="back-btn" @click="goBack">⬅️</button>
      <h2>❤️ My Favorites</h2>
    </div>

    <!-- Kalau kosong -->
    <div v-if="store.favorites.length === 0" class="empty">
      <p>Belum ada favorite</p>
    </div>

    <!-- Kalau ada favorite -->
    <div v-else class="favorites-list">
      <div v-for="food in store.favorites" :key="food.id" class="food-card">
        <!-- Gambar makanan -->
        <img :src="food.image" @click="selectedFood = food" />

        <!-- Info makanan -->
        <div class="food-info">
          <h4>{{ food.name }}</h4>
          <p class="price">{{ formatRupiah(food.price) }}</p>
          <small class="resto">{{ food.resto || "Resto Default" }}</small>
        </div>

        <!-- Tombol aksi -->
        <div class="actions">
          <button @click="addToCart(food)">+ Add</button>
          <button @click="removeFavorite(food)">❌ Remove</button>
        </div>
      </div>
    </div>

    <!-- Pop up detail makanan -->
    <FoodDetail
      v-if="selectedFood"
      :food="selectedFood"
      @close="selectedFood = null"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "@/stores/useStore";
import FoodDetail from "@/components/FoodDetail.vue";

const router = useRouter();
const store = useStore();
const selectedFood = ref(null);

const addToCart = (food) => {
  store.addToCart(food);
  alert(`${food.name} added to cart!`);
};

const removeFavorite = (food) => {
  store.toggleFavorite(food);
};

const formatRupiah = (number) => {
  if (!number && number !== 0) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
};

const goBack = () => {
  router.push("/dashboard");
};
</script>

<style scoped>
.favorites-page {
  padding: 15px;
  padding-bottom: 60px;
  font-family: "Segoe UI", sans-serif;
  background: #f9f9f9;
  min-height: 100vh;
}

/* Header */
.header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}
.back-btn {
  background: white;
  border: none;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}
.header h2 {
  margin: 0;
  flex: 1;
  text-align: center;
  color: #ff6600;
}

/* List Favorite */
.favorites-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.food-card {
  background: white;
  border-radius: 12px;
  padding: 8px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}
.food-card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  cursor: pointer;
}
.food-info h4 {
  margin: 6px 0 2px 0;
}
.food-info .price {
  margin: 0;
  font-weight: bold;
  color: #28a745;
}
.food-info .resto {
  display: block;
  color: gray;
  font-size: 12px;
}
.actions {
  display: flex;
  justify-content: space-between;
  gap: 4px;
  margin-top: 6px;
}
.actions button {
  flex: 1;
  padding: 6px 0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: white;
  font-size: 14px;
}
.actions button:first-child {
  background: #28a745;
}
.actions button:last-child {
  background: #ff3b3b;
}
.empty {
  text-align: center;
  color: gray;
  margin-top: 20px;
}
</style>
