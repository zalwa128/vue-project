<template>
  <div class="resto-detail" v-if="resto">
    <!-- Header -->
    <header class="header">
      <button @click="$router.back()" class="back-btn">⬅</button>
      <h2>{{ resto.name }}</h2>
    </header>

    <!-- Info Restoran -->
    <section class="resto-info">
      <h3>{{ resto.name }}</h3>
      <p class="category">{{ resto.category }}</p>
      <p class="rating">⭐ {{ resto.rating }}</p>
      <p class="address"><strong>📍</strong> {{ resto.address }}</p>
      <p v-if="resto.priceRange" class="price-range">💰 {{ resto.priceRange }}</p>
      <p v-if="resto.promo" class="promo">🔥 Promo: {{ resto.promo }}</p>
    </section>

    <!-- Menu -->
    <section class="menu">
      <h4>🍽️ Menu</h4>
      <div v-for="item in resto.menu" :key="item.id" class="menu-item">
        <img :src="item.image || '/default-food.jpg'" alt="Menu Item" class="menu-img"/>
        <div class="menu-info">
          <h5>{{ item.name }}</h5>
          <p class="price">Rp {{ item.price.toLocaleString() }}</p>
        </div>

        <!-- Tombol Favorite -->
        <button class="fav-btn" @click="store.toggleFavorite(item)">
          {{ store.isFavorite(item.id) ? "💖" : "🤍" }}
        </button>

        <button class="add-btn" @click="addToCart(item)">+ Tambah</button>
      </div>
    </section>

    <!-- Popup sukses -->
    <div v-if="showPopup" class="popup">
      <p>{{ lastItem?.name }} ditambahkan ke keranjang ✅</p>
      <div class="popup-actions">
        <button @click="goToCart">Lihat Keranjang</button>
        <button @click="closePopup">Tambah Lagi</button>
      </div>
    </div>
  </div>

  <div v-else>
    <p>Restoran tidak ditemukan</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useStore } from "@/stores/useStore";

const store = useStore();
const router = useRouter();
const route = useRoute();

const resto = store.getRestaurantById(route.params.id);

const showPopup = ref(false);
const lastItem = ref(null);

function addToCart(item) {
  if (!resto) return;
  store.addToCart(item, 1, resto.id);
  lastItem.value = item;
  showPopup.value = true;
}

function goToCart() {
  showPopup.value = false;
  router.push("/cart");
}

function closePopup() {
  showPopup.value = false;
}
</script>

<style scoped>
.resto-detail {
  font-family: Arial, sans-serif;
  color: #333;
}

.header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 1rem;
  background: #fff;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.back-btn {
  background: none;
  border: none;
  font-size: 1.4rem;
  cursor: pointer;
}

.resto-info {
  padding: 1rem;
  background: #fafafa;
  border-bottom: 1px solid #eee;
}

.resto-info h3 {
  margin: 0;
}

.category {
  color: #666;
  margin: 4px 0;
}

.rating {
  font-weight: bold;
  margin: 4px 0;
}

.address {
  font-size: 0.9rem;
  color: #444;
}

.price-range {
  font-size: 0.9rem;
  color: #007bff;
  margin: 4px 0;
}

.promo {
  font-size: 0.9rem;
  color: #e63946;
  font-weight: bold;
  margin-top: 4px;
}

.menu {
  padding: 1rem;
}

.menu h4 {
  margin-bottom: 0.5rem;
}

.menu-item {
  display: flex;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding: 0.8rem 0;
  gap: 10px;
}

.menu-img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
}

.menu-info {
  flex: 1;
}

.price {
  font-weight: bold;
  color: #28a745;
}

.add-btn {
  background: #28a745;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
}
.add-btn:hover {
  background: #218838;
}

/* Tombol Favorite */
.fav-btn {
  background: none;
  border: none;
  font-size: 1.4rem;
  cursor: pointer;
  margin-right: 6px;
}

/* Popup */
.popup {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  text-align: center;
  z-index: 999;
  width: 90%;
  max-width: 320px;
}
.popup-actions {
  display: flex;
  justify-content: space-around;
  margin-top: 0.5rem;
}
.popup-actions button {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.popup-actions button:first-child {
  background: #007bff;
  color: white;
}
.popup-actions button:last-child {
  background: #6c757d;
  color: white;
}
</style>
