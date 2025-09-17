<template>
  <div class="dashboard">
    <!-- Navbar -->
    <nav class="navbar">
      <div class="logo">
        <h2>Foodies</h2>
      </div>
      <div class="nav-actions">
        <!-- Tombol Login -->
        <button class="login-btn" @click="goToLogin">👤 </button>

        <!-- Tambahin tombol Favorite -->
    <button class="fav-btn" @click="goToFavorites">❤️</button>

        <!-- Lokasi -->
        <span class="lokasi-icon">📍 ID</span>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-text">
        <h1>Pesan Makanan Favoritmu 🍔</h1>
        <p>Temukan restoran dan menu terbaik untukmu</p>
      </div>
    </section>

    <!-- Kategori -->
    <div class="main-content">
      <h3>Pilih Kategori</h3>
      <div class="categories">
        <router-link
          v-for="cat in categories"
          :key="cat.name"
          :to="`/kategori/${cat.name}`"
          class="category-card"
        >
          <img :src="cat.image" />
          <p>{{ cat.name }}</p>
        </router-link>
      </div>
    </div>

    <!-- Restoran Rating Tertinggi -->
    <div class="main-content">
      <h3>🔥 Restoran Terbaik</h3>
      <div class="top-restos">
        <div
          v-for="resto in topRestaurants"
          :key="resto.id"
          class="resto-card"
          @click="goToResto(resto.id)"
        >
          <img :src="resto.picture" />
          <div class="resto-info">
            <h4>{{ resto.name }}</h4>
            <p>⭐ {{ resto.rating }}</p>
            <small>{{ resto.category }}</small>
          </div>
        </div>
      </div>
    </div>

    <!-- Rekomendasi Menu -->
    <div class="main-content">
      <h3>🍽️ Rekomendasi Menu</h3>
      <div class="recommend-menus">
        <div
          v-for="item in recommendedMenus"
          :key="item.id"
          class="menu-card"
        >
          <img :src="item.image" />
          <div class="menu-info">
            <h4>{{ item.name }}</h4>
            <p>Rp {{ item.price.toLocaleString() }}</p>
            <small>📍 {{ getRestaurantName(item.restaurantId) }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue"
import { useRouter } from "vue-router"
import { useStore } from "@/stores/useStore"

const router = useRouter()
const store = useStore()

const goToLogin = () => {
  router.push("/profile")
}

const goToFavorites = () => {
  router.push("/favorites");
};

// ambil restoran dengan rating tinggi (top 3)
const topRestaurants = computed(() =>
  [...store.restaurants].sort((a, b) => b.rating - a.rating).slice(0, 3)
)

// ambil 5 rekomendasi menu random dari semua restoran
const recommendedMenus = computed(() => {
  const allMenus = store.restaurants.flatMap((r) =>
    r.menu.map((m) => ({ ...m, restaurantId: r.id }))
  )
  return allMenus.sort(() => 0.5 - Math.random()).slice(0, 5)
})

const getRestaurantName = (id) => {
  const resto = store.getRestaurantById(id)
  return resto ? resto.name : "Unknown"
}

const categories = [
  { name: "Ayam", image: "/foods/ayamgeprek.jpeg" },
  { name: "Pizza", image: "/foods/pizza.jpeg" },
  { name: "Bakso", image: "/foods/bakso.jpeg" },
  { name: "Burger", image: "/foods/burger.jpeg" },
  { name: "Noodles", image: "/foods/friednoodles.jpeg" },
  { name: "Drinks", image: "/foods/kopsu.jpeg" },
  { name: "Dessert", image: "/foods/martabak.jpeg" },
  { name: "Rice", image: "/foods/nasgor.jpeg" },
]
</script>

<style scoped>
.dashboard {
  padding-bottom: 60px;
  font-family: "Segoe UI", sans-serif;
  background: #f9f9f9;
  min-height: 100vh;
}

/* NAVBAR */
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 15px 30px;
  position: absolute;
  width: 100%;
  top: 0;
  left: 0;
  color: white;
  font-weight: 600;
  z-index: 10;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.login-btn {
  background: white;
  color: #333;
  border: none;
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: 500;
  cursor: pointer;
}

.fav-btn {
  background: white;
  border: none;
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: 500;
  cursor: pointer;
  color: #e74c3c;
}


.lokasi-icon {
  font-size: 14px;
}

/* HERO */
.hero-section {
  position: relative;
  height: 300px;
  background-image: linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),
    url("https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop");
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  padding: 20px 30px;
  border-radius: 0 0 20px 20px;
}

.hero-text {
  color: white;
  z-index: 2;
}
.hero-text h1 {
  margin: 0;
  font-size: 28px;
  font-weight: bold;
}
.hero-text p {
  margin: 5px 0 0;
  font-size: 14px;
}

/* MAIN CONTENT */
.main-content {
  padding: 20px;
  margin-top: 10px;
}

/* KATEGORI */
.categories {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 20px;
}

.category-card {
  text-align: center;
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  text-decoration: none;
  color: black;
  transition: transform 0.2s;
}
.category-card:hover {
  transform: translateY(-4px);
}
.category-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 10px;
}
.category-card p {
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
}

/* RESTO TERBAIK */
.top-restos {
  display: flex;
  gap: 15px;
  margin-top: 15px;
  overflow-x: auto;
}
.resto-card {
  min-width: 200px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s;
}
.resto-card:hover {
  transform: translateY(-4px);
}
.resto-card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}
.resto-info {
  padding: 10px;
}
.resto-info h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}
.resto-info p {
  margin: 2px 0;
  font-size: 14px;
  color: #f39c12;
}

/* REKOMENDASI MENU */
.recommend-menus {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-top: 15px;
}
.menu-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}
.menu-card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}
.menu-info {
  padding: 10px;
}
.menu-info h4 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}
.menu-info p {
  margin: 4px 0;
  font-weight: bold;
  color: #27ae60;
}
.menu-info small {
  color: #666;
}
</style>
