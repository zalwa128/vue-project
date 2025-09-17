<template>
  <div class="promo-slider">
    <div class="slides" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
      <div class="slide" v-for="(promo, index) in promos" :key="index">
        <img :src="promo.image" :alt="promo.title" />
      </div>
    </div>

    <!-- Indicator -->
    <div class="indicators">
      <span v-for="(promo, index) in promos" :key="index"
            :class="{ active: index === currentIndex }"
            @click="goToSlide(index)"></span>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      currentIndex: 0,
      promos: [
        { image: "/promo1.jpeg", title: "Diskon 50%" },
        { image: "/promo2.jpeg", title: "Gratis Ongkir" },
        { image: "/promo3.jpeg", title: "Cashback 20%" }
      ],
      interval: null
    }
  },
  mounted() { this.startAutoSlide() },
  beforeUnmount() { clearInterval(this.interval) },
  methods: {
    startAutoSlide() { this.interval = setInterval(() => { this.currentIndex = (this.currentIndex + 1) % this.promos.length }, 3000) },
    goToSlide(index) { this.currentIndex = index; clearInterval(this.interval); this.startAutoSlide() }
  }
}
</script>

<style scoped>
.promo-slider {
  width: 100%;
  aspect-ratio: 16 / 5;
  overflow: hidden;
  border-radius: 10px;
}

.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 10px;
}

.slides { display: flex; transition: transform 0.5s ease-in-out; }
.slide { min-width: 100%; }

.indicators {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}

.indicators span {
  width: 10px; height: 10px;
  background: #ccc;
  border-radius: 50%;
  cursor: pointer;
}

.indicators .active { background: #ff6600; }
</style>
