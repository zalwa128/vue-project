<template>
  <div class="profile-page">
    <!-- Header Section -->
    <div class="header">
      <button class="back-btn" @click="router.push('/dashboard')">←</button>
      <h2>Profil Saya</h2>
    </div>
    
    <!-- Profile Header -->
    <div class="profile-header">
      <img :src="avatarPreview" class="avatar" alt="Avatar"/>
      <input type="file" @change="onFileChange" accept="image/*" class="avatar-file" />
      <h2>{{ name }}</h2>
      <p>{{ email }}</p>
    </div>

    <!-- Info Card -->
    <div class="info-card">
      <div class="info-item">
        <span>👤 Username:</span>
        <span>{{ store.user?.username }}</span>
      </div>
      <div class="info-item">
        <span>📞 No. HP:</span>
        <span>{{ phone || "-" }}</span>
      </div>
      <div class="info-item">
        <span>📍 Alamat:</span>
        <div>
          <div
            v-for="(addr,index) in store.user?.addresses || []"
            :key="index"
            class="address-item"
          >
            {{ index+1 }}. {{ addr }}
            <button class="delete-addr" @click="removeAddress(index)">❌</button>
          </div>
        </div>
      </div>
      <div class="info-item">
        <span>🛒 Items in Cart:</span>
        <span>{{ store.cart.length }}</span>
      </div>
    </div>

    <!-- Actions -->
    <div class="actions">
      <button class="btn edit" @click="showEditForm = true">✏️ Edit Profile</button>
      <button class="btn logout" @click="handleLogout">🚪 Logout</button>
      <button class="btn delete" @click="deleteAccount">❌ Hapus Akun</button>
    </div>

    <!-- Modal Edit -->
    <transition name="fade">
      <div v-if="showEditForm" class="modal">
        <div class="modal-content">
          <h3>Edit Profile</h3>
          <input v-model="name" placeholder="Name" />
          <input v-model="email" placeholder="Email" />
          <input v-model="phone" placeholder="Nomor HP" />
          <textarea v-model="newAddress" placeholder="Tambah alamat baru"></textarea>

          <div class="modal-actions">
            <button class="btn save" @click="saveProfile">💾 Simpan</button>
            <button class="btn cancel" @click="showEditForm = false">❌ Batal</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStore } from '@/stores/useStore'
import { useRouter } from 'vue-router'

const store = useStore()
const router = useRouter()

const name = ref(store.user?.name || store.user?.username)
const email = ref(store.user?.email || '')
const phone = ref(store.user?.phone || '')
const newAddress = ref('')
const avatarPreview = ref(store.user?.avatar || 'https://via.placeholder.com/120')
let avatarFile = null

const showEditForm = ref(false)

const onFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    avatarFile = file
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarPreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const saveProfile = () => {
  const updatedUser = {
    ...store.user,
    name: name.value,
    email: email.value,
    phone: phone.value,
    avatar: avatarPreview.value,
    addresses: [
      ...(store.user?.addresses || []),
      ...(newAddress.value ? [newAddress.value] : [])
    ]
  }
  store.user = updatedUser
  localStorage.setItem("currentUser", JSON.stringify(updatedUser))
  let users = JSON.parse(localStorage.getItem("users")) || []
  users = users.map(u => (u.username === updatedUser.username ? updatedUser : u))
  localStorage.setItem("users", JSON.stringify(users))
  alert("Profile updated!")
  showEditForm.value = false
  newAddress.value = ""
}

const removeAddress = (index) => {
  const updatedUser = {
    ...store.user,
    addresses: store.user.addresses.filter((_, i) => i !== index)
  }
  store.user = updatedUser
  localStorage.setItem("currentUser", JSON.stringify(updatedUser))
  let users = JSON.parse(localStorage.getItem("users")) || []
  users = users.map(u => (u.username === updatedUser.username ? updatedUser : u))
  localStorage.setItem("users", JSON.stringify(users))
}

const handleLogout = () => {
  store.logout()
  router.push('/')
}

const deleteAccount = () => {
  if (confirm("Yakin mau hapus akun?")) {
    let users = JSON.parse(localStorage.getItem("users")) || []
    users = users.filter(u => u.username !== store.user?.username)
    localStorage.setItem("users", JSON.stringify(users))
    localStorage.removeItem("currentUser")
    store.logout()
    router.push('/')
  }
}
</script>

<style scoped>
.profile-page {
  background: #f9f9f9;
  min-height: 100vh;
  padding-bottom: 90px;
  text-align: center;
}

/* Header ala Gojek */
.header {
  display: flex;
  align-items: center;
  gap: 10px;
  color: black;
  padding: 14px 16px;
  position: sticky;
  top: 0;
  z-index: 10;
}

.back-btn {
  background: transparent;
  border: none;
  font-size: 22px;
  color: white;
  cursor: pointer;
}

.header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
  color: white;
}

/* Profile */
.profile-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 20px 0;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 3px solid #333;
  object-fit: cover;
  margin-bottom: 10px;
}

.avatar-file {
  margin-bottom: 10px;
}

/* Info card */
.info-card {
  background: white;
  padding: 15px;
  border-radius: 16px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  margin: 0 15px 20px;
  text-align: left;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}
.info-item:last-child { border-bottom: none; }

.address-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
}

.delete-addr {
  background: #f44336;
  color: white;
  border: none;
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}

/* Actions */
.actions .btn {
  width: 85%;
  margin: 6px auto;
  padding: 10px;
  border-radius: 10px;
  border: none;
  font-size: 14px;
  cursor: pointer;
  display: block;
}
.btn.edit { background: #007bff; color: white; }
.btn.logout { background: #ff9800; color: white; }
.btn.delete { background: #f44336; color: white; }

/* Modal */
.modal { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 999; }
.modal-content { background: white; width: 90%; max-width: 400px; padding: 20px; border-radius: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.3); display: flex; flex-direction: column; gap: 10px; }
.modal-actions { display: flex; gap: 10px; margin-top: 15px; }
.modal-content input, .modal-content textarea { padding: 10px; border-radius: 8px; border: 1px solid #ccc; }
.btn.save { background: #28a745; color: white; flex: 1; }
.btn.cancel { background: #999; color: white; flex: 1; }
.fade-enter-active, .fade-leave-active { transition: all 0.3s ease; }
.fade-enter-from, .fade-leave-to { transform: scale(0.9); opacity: 0; }
</style>
