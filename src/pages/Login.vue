<template>
  <div class="login-landing">
    <div class="overlay"></div>
    <div class="card">
      <h1>Welcome to Foodies!</h1>
      <p>Your go-to app for a hassle-free life. We are here to help all your needs, anytime and anywhere</p>

      <button class="login-btn" @click="goLogin">Log in</button>
      <button class="signup-btn" @click="goRegister">I’m new, sign me up!</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goLogin = () => router.push('/login')
const goRegister = () => router.push('/register')
</script>

<style scoped>
.login-landing {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: url('/assets/background.jpeg') center/cover no-repeat;
  font-family: "Segoe UI", sans-serif;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.4);
}

.card {
  position: relative;
  z-index: 2;
  background: rgba(255,255,255,0.95);
  padding: 40px 30px;
  border-radius: 16px;
  text-align: center;
  width: 90%;
  max-width: 360px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.3);
}

.card h1 {
  margin-bottom: 16px;
  font-size: 26px;
  color: #333;
}

.card p {
  font-size: 14px;
  color: #555;
  margin-bottom: 24px;
  line-height: 1.4;
}

button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;
}

button:hover {
  transform: translateY(-2px);
  opacity: 0.95;
}

.login-btn {
  background: #ff6600;
  color: white;
}

.signup-btn {
  background: #28a745;
  color: white;
}

/* Responsive Mobile */
@media (max-width: 480px) {
  .card {
    padding: 30px 20px;
  }
  .card h1 {
    font-size: 22px;
  }
  button {
    font-size: 15px;
    padding: 10px;
  }
}
</style>
