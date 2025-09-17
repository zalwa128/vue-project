<template>
  <div class="cart-page">
    <button class="back-btn" @click="goBack">← Kembali ke Dashboard</button>
    <h2>🛒 Keranjang</h2>

    <div v-if="store.cart.length === 0" class="empty">
      <p>Keranjang kosong. Yuk pilih menu dulu 🍴</p>
    </div>

    <div v-else>
      <div class="restaurant-info">
        <h3>{{ restaurantName }}</h3>
        <p class="alamat">{{ alamatPengiriman || "Belum ada alamat" }}</p>
      </div>
      <div
        v-for="(item, index) in store.cart"
        :key="index"
        class="cart-item"
      >
        <img :src="item.image" alt="gambar makanan" />
        <div class="info">
          <h4>{{ item.name }}</h4>
          <p>Rp {{ item.price.toLocaleString() }}</p>
          <div class="qty">
            <button @click="kurangQty(index)">-</button>
            <span>{{ item.qty }}</span>
            <button @click="tambahQty(index)">+</button>
          </div>
        </div>
        <div class="hapus">
          <p>Rp {{ (item.price * item.qty).toLocaleString() }}</p>
          <button class="delete" @click="hapusItem(index)">Hapus</button>
        </div>
      </div>

      <!-- Alamat -->
      <div class="alamat-section">
        <label>Alamat Pengiriman:</label>
        <input
          type="text"
          v-model="alamatPengiriman"
          placeholder="Masukkan alamat lengkap..."
        />
      </div>

      <!-- Metode pembayaran -->
      <div class="pembayaran-section">
        <label>Pilih Metode Pembayaran:</label>
        <select v-model="metodePembayaran">
          <option disabled value="">-- Pilih metode --</option>
          <option value="cod">COD (Bayar di tempat)</option>
          <option value="transfer">Transfer Bank</option>
          <option value="ewallet">E-Wallet (OVO, Dana, Gopay)</option>
        </select>
      </div>

      <!-- Ringkasan -->
      <div class="summary">
        <p>Subtotal: Rp {{ subtotal.toLocaleString() }}</p>
        <p>Ongkir: Rp {{ ongkir.toLocaleString() }}</p>
        <p v-if="store.activePromo" class="promo-active">
          ✅ Promo: {{ store.activePromo.title }}
        </p>
        <p class="total">
          Total: <b>Rp {{ total.toLocaleString() }}</b>
        </p>
      </div>

      <!-- Tombol checkout -->
      <div class="footer">
        <button class="checkout" @click="checkout">Checkout</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import { useStore } from "@/stores/useStore"
import { useRouter } from "vue-router"

const store = useStore()
const router = useRouter()

const alamatPengiriman = ref("")
const metodePembayaran = ref("")

// ✅ Nama restoran ambil dari item pertama di cart
const restaurantName = computed(() => {
  if (store.cart.length > 0) {
    return store.cart[0].restaurant || "Restoran Tidak Diketahui"
  }
  return "Keranjang Kosong"
})

// Hitung subtotal
const subtotal = computed(() =>
  store.cart.reduce((sum, item) => sum + item.price * item.qty, 0)
)

// Ongkir default Rp10.000
const baseOngkir = 10000
const ongkir = computed(() => {
  if (store.activePromo?.type === "free_shipping") {
    return 0
  }
  return baseOngkir
})

// Total harga
const total = computed(() => {
  let totalHarga = subtotal.value + ongkir.value
  if (store.activePromo?.type === "discount") {
    totalHarga -= subtotal.value * store.activePromo.value
  }
  return totalHarga
})

const tambahQty = (i) => {
  store.cart[i].qty++
  store.addToCart(store.cart[i], 0)
}
const kurangQty = (i) => {
  if (store.cart[i].qty > 1) {
    store.cart[i].qty--
    store.addToCart(store.cart[i], 0)
  }
}
const hapusItem = (i) => {
  store.removeFromCart(store.cart[i].id)
}

const checkout = () => {
  if (!alamatPengiriman.value) return alert("Isi alamat pengiriman dulu!")
  if (!metodePembayaran.value) return alert("Pilih metode pembayaran dulu!")

  store.addOrder({
    address: alamatPengiriman.value,
    payment: metodePembayaran.value,
    restaurant: restaurantName.value,
    promo: store.activePromo,
    subtotal: subtotal.value,
    shipping: ongkir.value,
    total: total.value
  })

  alert("Pesanan berhasil dibuat!")
  router.push("/orders")
}

// Tombol kembali ke dashboard
const goBack = () => {
  router.push("/dashboard")
}
</script>

<style scoped>
.cart-page {
  padding: 16px;
}
.back-btn {
  background: #ccc;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 12px;
}
.restaurant-info {
  background: #f9f9f9;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 10px;
}
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fafafa;
  padding: 10px;
  margin-bottom: 8px;
  border-radius: 8px;
}
.cart-item img {
  width: 60px;
  height: 60px;
  border-radius: 6px;
  margin-right: 10px;
}
.info {
  flex: 1;
}
.qty button {
  padding: 2px 8px;
  margin: 0 5px;
}
.hapus {
  text-align: right;
}
.delete {
  background: red;
  color: white;
  border: none;
  padding: 5px 8px;
  cursor: pointer;
  border-radius: 5px;
}
.alamat-section,
.pembayaran-section {
  margin: 15px 0;
  display: flex;
  flex-direction: column;
}
.alamat-section input,
.pembayaran-section select {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
}
.summary {
  margin-top: 12px;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 8px;
}
.summary p {
  margin: 6px 0;
}
.promo-active {
  color: green;
  font-size: 0.9rem;
}
.total {
  font-size: 1.2rem;
  font-weight: bold;
  margin-top: 8px;
}
.footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
.checkout {
  background: green;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
