<template>
  <div class="register-container">
    <div class="register-card">
      <h2>Register</h2>
      <input v-model="username" placeholder="Username" />
      <input v-model="password" type="password" placeholder="Password" />
      <button @click="handleRegister">Daftar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const router = useRouter()

const handleRegister = () => {
  let users = JSON.parse(localStorage.getItem('users')) || []
  if (users.find(u => u.username === username.value)) {
    alert('Username sudah terdaftar!')
    return
  }
  users.push({
    username: username.value,
    password: password.value,
    name: username.value,
    email: `${username.value}@email.com`
  })
  localStorage.setItem('users', JSON.stringify(users))
  alert('Registrasi berhasil! Silakan login.')
  router.push('/')
}
</script>

<style scoped>
.register-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: url('@/assets/background.jpeg') no-repeat center center/cover;
  overflow: hidden;
}

/* overlay blur */
.register-container::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.2); 
  backdrop-filter: blur(6px); 
  z-index: 1;
}

.register-card {
  position: relative;
  z-index: 1;
  width: 320px;
  padding: 25px;
  background: rgba(255, 255, 255, 0.8); 
  border-radius: 12px;
  text-align: center;
  backdrop-filter: blur(6px); 
}


.register-card h2 {
  margin-bottom: 20px;
  color: #333;
}

.register-card input {
  width: 90%;
  padding: 10px 12px;
  margin: 8px 0;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
}

.register-card button {
  width: 100%;
  padding: 10px;
  margin-top: 12px;
  background: #28a745;
  border: none;
  color: white;
  font-size: 16px;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
}

.register-card button:hover {
  background: #218838;
}

.register-card p {
  margin-top: 15px;
  font-size: 14px;
  color: #555;
}

.register-card a {
  color: #28a745;
  text-decoration: none;
  font-weight: bold;
}
</style>
