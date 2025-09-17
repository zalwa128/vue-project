<template>
  <div class="category-page">
    <!-- Breadcrumb -->
    <nav class="breadcrumb">
      <router-link to="/dashboard">Home</router-link> ›
      <span>{{ categoryName }}</span>
    </nav>

    <!-- Header kategori -->
    <header class="header">
      <h2>{{ categoryName }}</h2>
    </header>

    <!-- Search bar -->
    <div class="search-bar">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Cari restoran atau menu..."
      />
    </div>

    <!-- Promo section -->
    <section class="promo">
      <h3>Promo Makanan Pesan Antar di Bandung</h3>
      <div class="promo-cards">
        <div
          v-for="promo in store.promos"
          :key="promo.id"
          class="promo-card"
          @click="store.applyPromo(promo.id)"
          :class="{ active: store.activePromo?.id === promo.id }"
        >
          {{ promo.title }}
        </div>
      </div>
      <div v-if="store.activePromo" class="promo-active">
        ✅ Promo aktif: <strong>{{ store.activePromo.title }}</strong>
      </div>
    </section>

    <!-- List restoran -->
    <RestoList :category="categoryName" :search="searchQuery" />
  </div>
</template>

<script setup>
import { useRoute } from "vue-router"
import { ref } from "vue"
import { useStore } from "@/stores/useStore"
import RestoList from "@/pages/RestoList.vue"

const route = useRoute()
const store = useStore()

const categoryName = route.params.category || "All"
const searchQuery = ref("")
</script>

<style scoped>
.breadcrumb {
  font-size: 0.9rem;
  margin: 1rem;
  color: #666;
}
.breadcrumb a {
  color: #007bff;
  text-decoration: none;
}
.header {
  padding: 1rem;
  font-size: 1.5rem;
  font-weight: bold;
}
.search-bar {
  padding: 0.5rem 1rem;
}
.search-bar input {
  width: 100%;
  padding: 0.6rem;
  border-radius: 8px;
  border: 1px solid #ccc;
}
.promo {
  padding: 1rem;
}
.promo-cards {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
.promo-card {
  background: #ffeedd;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  flex: 1;
  cursor: pointer;
  transition: 0.2s;
  text-align: center;
}
.promo-card:hover {
  background: #ffddbb;
}
.promo-card.active {
  border: 2px solid #ff5722;
  background: #fff3e0;
}
.promo-active {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: green;
}
</style>
