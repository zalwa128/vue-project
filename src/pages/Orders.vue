<template>
  <div class="orders-page">
    <!-- Tombol kembali -->
    <button class="back-btn" @click="goBack">← Kembali ke Dashboard</button>

    <h2>📦 Riwayat Pesanan</h2>

    <div v-if="store.orders.length === 0" class="empty">
      <p>Belum ada pesanan.</p>
    </div>

    <div v-else class="order-list">
      <div v-for="order in store.orders" :key="order.id" class="order-card">
        <h4>Order #{{ order.id }}</h4>
        <p><b>Restoran:</b> {{ store.getRestaurantById(order.restaurantId)?.name || 'Tidak diketahui' }}</p>
        <p><b>Tanggal:</b> {{ order.date }}</p>
        <p><b>Alamat:</b> {{ order.alamatPengiriman }}</p>
        <p><b>Estimasi Antar:</b> {{ order.delivery?.eta || 'Menunggu estimasi' }}</p>
        <p><b>Status Antar:</b> {{ order.delivery?.status || 'Belum diproses' }}</p>

        <table class="order-items">
          <thead>
            <tr>
              <th>Nama Item</th>
              <th>Jumlah</th>
              <th>Subtotal</th>
              <th>Review</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in order.items" :key="item.id">
              <td>{{ item.name }}</td>
              <td>{{ item.qty }}</td>
              <td>Rp {{ (item.qty * item.price).toLocaleString() }}</td>
              <td>
                <button @click="kasihReview(item)">Kasih Review</button>
              </td>
            </tr>
          </tbody>
        </table>

        <p><b>Total:</b> Rp {{ order.total.toLocaleString() }}</p>
        <p><b>Metode Pembayaran:</b> {{ order.payment }}</p>
        <p><b>Status Pembayaran:</b> {{ order.statusPembayaran }}</p>

        <!-- Tombol untuk update status COD -->
        <div v-if="order.payment === 'COD' && order.statusPembayaran === 'Pending'">
          <button class="pay-btn" @click="markAsPaid(order)">✔ Tandai Sudah Bayar</button>
        </div>

        <div class="order-actions" v-if="order.delivery?.status === 'Selesai'">
          <button class="reorder" @click="pesanLagi(order)">🔄 Pesan Lagi</button>
          <button class="rate" @click="openRatingModal(order)">⭐ Kasih Rating Restoran</button>
        </div>
      </div>
    </div>

    <!-- Modal Rating Restoran -->
    <div v-if="showRatingModal" class="modal-overlay">
      <div class="modal">
        <h3>Kasih Rating untuk {{ selectedRestaurant }}</h3>
        <div class="stars">
          <span
            v-for="n in 5"
            :key="n"
            class="star"
            :class="{ active: n <= rating }"
            @click="setRating(n)"
          >
            ⭐
          </span>
        </div>
        <div class="modal-actions">
          <button @click="submitRating">Kirim</button>
          <button class="cancel" @click="closeRatingModal">Batal</button>
        </div>
      </div>
    </div>

    <!-- Modal Review Item -->
    <div v-if="showReviewModal" class="modal-overlay">
      <div class="modal">
        <h3>Kasih Review untuk {{ selectedItem?.name }}</h3>
        <div class="stars">
          <span
            v-for="n in 5"
            :key="n"
            class="star"
            :class="{ active: n <= itemRating }"
            @click="setItemRating(n)"
          >
            ⭐
          </span>
        </div>
        <textarea v-model="itemComment" placeholder="Tulis komentar..." rows="3"></textarea>
        <div class="modal-actions">
          <button @click="submitItemReview">Kirim</button>
          <button class="cancel" @click="closeItemReview">Batal</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useStore } from "@/stores/useStore";
import { ref } from "vue";
import { useRouter } from "vue-router";

const store = useStore();
const router = useRouter();

// Modal rating restoran
const showRatingModal = ref(false);
const selectedRestaurant = ref("");
const selectedOrder = ref(null);
const rating = ref(0);

// Modal review item
const showReviewModal = ref(false);
const selectedItem = ref(null);
const itemRating = ref(0);
const itemComment = ref("");

// Fungsi review item
const kasihReview = (item) => {
  selectedItem.value = item;
  itemRating.value = 0;
  itemComment.value = "";
  showReviewModal.value = true;
};
const closeItemReview = () => {
  showReviewModal.value = false;
};
const setItemRating = (n) => {
  itemRating.value = n;
};
const submitItemReview = () => {
  if (itemRating.value === 0) {
    alert("Pilih bintang dulu ⭐");
    return;
  }
  alert(
    `Review terkirim!\nItem: ${selectedItem.value.name}\nBintang: ${itemRating.value}\nKomentar: ${itemComment.value}`
  );
  showReviewModal.value = false;
};

// Fungsi rating restoran
const openRatingModal = (order) => {
  selectedRestaurant.value = store.getRestaurantById(order.restaurantId)?.name || "Restoran";
  selectedOrder.value = order;
  rating.value = 0;
  showRatingModal.value = true;
};
const closeRatingModal = () => {
  showRatingModal.value = false;
};
const setRating = (n) => {
  rating.value = n;
};
const submitRating = () => {
  if (rating.value === 0) {
    alert("Pilih rating dulu ⭐");
    return;
  }
  alert(`Terima kasih! Kamu memberi rating ${rating.value} ⭐ untuk ${selectedRestaurant.value}`);
  showRatingModal.value = false;
};

// Fungsi lain
const pesanLagi = (order) => {
  order.items.forEach((item) => {
    store.cart.push({ ...item });
  });
  alert("Pesanan dimasukkan ke keranjang lagi ✅");
};

const markAsPaid = (order) => {
  order.statusPembayaran = "Paid";
  alert(`Order #${order.id} ditandai sebagai sudah dibayar ✅`);
};

// Tombol kembali ke dashboard
const goBack = () => {
  router.push("/dashboard");
};
</script>

<style scoped>
.orders-page {
  padding: 1rem;
}

.back-btn {
  background: #ccc;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 12px;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.order-card {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 1rem;
  background: #fff;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.order-items {
  width: 100%;
  border-collapse: collapse;
  margin: 0.5rem 0;
}

.order-items th,
.order-items td {
  border: 1px solid #ddd;
  padding: 6px;
  text-align: center;
}

.order-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
}

.reorder {
  background: #007bff;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}

.rate {
  background: #ffc107;
  color: black;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}

.pay-btn {
  background: green;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 10px;
}

/* Modal Styling */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 20px;
  border-radius: 10px;
  width: 300px;
  text-align: center;
}

.stars {
  font-size: 28px;
  margin: 10px 0;
}

.star {
  cursor: pointer;
  transition: transform 0.2s;
}

.star:hover {
  transform: scale(1.2);
}

.star.active {
  color: gold;
}

textarea {
  width: 100%;
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #ddd;
  margin-top: 10px;
}

.modal-actions {
  display: flex;
  justify-content: space-around;
  margin-top: 15px;
}

.modal-actions button {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.modal-actions .cancel {
  background: #ccc;
}

.modal-actions button:first-child {
  background: green;
  color: white;
}
</style>
