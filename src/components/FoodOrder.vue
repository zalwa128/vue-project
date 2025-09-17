<template>
  <div class="food-order">
    <MenuList :menu="menu" @add-to-cart="addToCart" />
    <Cart :cart="cart" @remove-item="removeFromCart" />
  </div>
</template>

<script>
import MenuList from './MenuList.vue'
import Cart from './Cart.vue'

export default {
  components: { MenuList, Cart },
  data() {
    return {
      menu: [
        { id: 1, name: "Burger", price: 25000 },
        { id: 2, name: "Pizza", price: 50000 },
        { id: 3, name: "Fried Chicken", price: 20000 },
        { id: 4, name: "Ice Tea", price: 10000 }
      ],
      cart: []
    }
  },
  methods: {
    addToCart(item) {
      this.cart.push(item)
    },
    removeFromCart(index) {
      this.cart.splice(index, 1)
    }
  }
}
</script>

<style>
.food-order {
  display: flex;
  justify-content: space-around;
  margin-top: 20px;
  gap: 20px;
}
</style>
