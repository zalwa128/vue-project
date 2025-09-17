<template>
  <div class="menu-list">
    <h2>Menu</h2>
    <ul>
      <li v-for="item in menu" :key="item.id">
        {{ item.name }} - Rp {{ item.price }}
        <button @click="$emit('add-to-cart', item)">Add</button>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: ['menu']
}
</script>

<style>
.menu-list {
  background: white;
  padding: 20px;
  border-radius: 10px;
  width: 40%;
  box-shadow: 0px 2px 5px rgba(0,0,0,0.1);
}
.menu-list li {
  margin: 10px 0;
  display: flex;
  justify-content: space-between;
}
button {
  padding: 5px 10px;
  background: #007bff;
  border: none;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}
button:hover {
  background: #0056b3;
}
</style>
