<template>
  <div class="cart">
    <h2>🛒 Cart</h2>
    <ul>
      <li v-for="(item, index) in cart" :key="index">
        {{ item.name }} - Rp {{ item.price }}
        <button @click="$emit('remove-item', index)">❌</button>
      </li>
    </ul>
    <p v-if="cart.length === 0">Cart is empty</p>
    <h3 v-else>Total: Rp {{ total }}</h3>
  </div>
</template>

<script>
export default {
  props: ['cart'],
  computed: {
    total() {
      return this.cart.reduce((sum, item) => sum + item.price, 0)
    }
  }
}
</script>

<style>
.cart {
  background: white;
  padding: 20px;
  border-radius: 10px;
  width: 40%;
  box-shadow: 0px 2px 5px rgba(0,0,0,0.1);
}
.cart li {
  margin: 10px 0;
  display: flex;
  justify-content: space-between;
}
</style>
