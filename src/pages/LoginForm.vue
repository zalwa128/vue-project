<template>
  <div class="login-container">
    <div class="login-card">
      <h2>Login</h2>
      <input v-model="username" placeholder="Username" />
      <input v-model="password" type="password" placeholder="Password" />
      <button @click="handleLogin">Login</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from '@/stores/useStore'

const username = ref('')
const password = ref('')
const store = useStore()
const router = useRouter()

const handleLogin = () => {
  if (store.login(username.value, password.value)) {
    router.push('/dashboard')
  } else {
    alert('Username atau password salah!')
  }
}
</script>

<style scoped>
.login-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-image: url('/assets/background.jpeg'); 
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.login-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backdrop-filter: blur(6px); 
  background-color: rgba(0, 0, 0, 0.2); 
  z-index: 1;
}

.login-card {
  position: relative;
  z-index: 2;
  width: 320px;
  padding: 25px;
  background: rgba(255, 255, 255, 0.9); 
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  text-align: center;
}

.login-card h2 {
  margin-bottom: 20px;
  color: #333;
}

.login-card input {
  width: 90%;
  padding: 10px 12px;
  margin: 8px 0;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
}

.login-card button {
  width: 100%;
  padding: 10px;
  margin-top: 12px;
  background: #ff6600;
  border: none;
  color: white;
  font-size: 16px;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
}

.login-card button:hover {
  background: #e65c00;
}

.login-card p {
  margin-top: 15px;
  font-size: 14px;
  color: #555;
}

.login-card a {
  color: #ff6600;
  text-decoration: none;
  font-weight: bold;
}
</style>
