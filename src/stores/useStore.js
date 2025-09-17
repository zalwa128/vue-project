import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useStore = defineStore('main', () => {
  // ==================== USER LOGIN ====================
  const user = ref(JSON.parse(localStorage.getItem('currentUser')) || null)
  const isLoggedIn = computed(() => !!user.value)

  // ==================== CART PER USER ====================
  const cart = ref([])
  const orders = ref([])
  const favorites = ref([])

  const loadUserData = (username) => {
    cart.value = JSON.parse(localStorage.getItem(`cart_${username}`)) || []
    orders.value = JSON.parse(localStorage.getItem(`orders_${username}`)) || []
    favorites.value = JSON.parse(localStorage.getItem(`favorites_${username}`)) || []
  }

  const saveUserData = () => {
    if (!user.value?.username) return
    localStorage.setItem(`cart_${user.value.username}`, JSON.stringify(cart.value))
    localStorage.setItem(`orders_${user.value.username}`, JSON.stringify(orders.value))
    localStorage.setItem(`favorites_${user.value.username}`, JSON.stringify(favorites.value))
  }

  watch(cart, saveUserData, { deep: true })
  watch(orders, saveUserData, { deep: true })
  watch(favorites, saveUserData, { deep: true })

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || []
    const u = users.find(u => u.username === username && u.password === password)
    if (u) {
      user.value = u
      localStorage.setItem('currentUser', JSON.stringify(u))
      loadUserData(u.username)
      return true
    }
    return false
  }

  const logout = () => {
    if (user.value?.username) saveUserData()
    user.value = null
    cart.value = []
    orders.value = []
    favorites.value = []
    localStorage.removeItem('currentUser')
  }

  const updateUserProfile = (data) => {
    if (!user.value) return
    user.value = { ...user.value, ...data }
    localStorage.setItem('currentUser', JSON.stringify(user.value))

    let users = JSON.parse(localStorage.getItem('users')) || []
    users = users.map(u =>
      u.username === user.value.username ? { ...u, ...data } : u
    )
    localStorage.setItem('users', JSON.stringify(users))
  }

  // ==================== MENU & RESTAURANTS ====================
  const restaurants = ref([
    {
      id: 'r1',
      name: 'Warung Ayam Goreng Mbok Siti',
      category: 'Ayam',
      rating: 4.6,
      picture: '/foods/ayamgeprek.jpeg',
      address: 'Jl. Merdeka No.1',
      menu: [
        { id: 101, name: "Ayam Geprek", price: 28000, image: "/foods/ayamgeprek.jpeg" },
        { id: 102, name: "Sate Ayam", price: 27000, image: "/foods/sateaym.jpeg" },
        { id: 103, name: "Sate Taichan", price: 36000, image: "/foods/satetaichan.jpeg" }
      ]
    },

    {
      id: 'r2',
      name: 'Pizza House',
      category: 'Pizza',
      rating: 4.3,
      picture: '/foods/pizza.jpeg',
      address: 'Jl. Piza No.2',
      menu: [
        { id: 201, name: "Cheese Pizza", price: 25000, image: "/foods/pizza.jpeg" },
        { id: 202, name: "Pepperoni Pizza", price: 30000, image: "/foods/pizza.jpeg" }
      ]
    },

    {
      id: 'r3',
      name: 'Bakso Pak Jaya',
      category: 'Bakso',
      rating: 4.8,
      picture: '/foods/bakso.jpeg',
      address: 'Jl. Bakso No.3',
      menu: [
        { id: 301, name: "Mie Bakso", price: 18000, image: "/foods/bakso.jpeg" },
        { id: 302, name: "Bakso Jumbo", price: 25000, image: "/foods/bakso.jpeg" }
      ]
    },

    {
      id: 'r4',
      name: 'Burger King',
      category: 'Burger',
      rating: 4.8,
      picture: '/foods/burger.jpeg',
      address: 'Jl. Bakso No.3',
      menu: [
        { id: 401, name: "Burger Chiken", price: 25000, image: "/foods/burger.jpeg" },
        { id: 402, name: "Crispy Comté Frico Cheeseburgers", price: 35000, image: "/foods/burger2.jpeg" }
      ]
    },

    {
      id: 'r5',
      name: 'Joffi Ramen',
      category: 'Noodles',
      rating: 4.8,
      picture: '/foods/ramen.jpeg',
      address: 'Jl. Bakso No.3',
      menu: [
        { id: 501, name: "Burger Chiken", price: 18000, image: "/foods/ramen2.jpeg" },
        { id: 502, name: "Crispy Comté Frico Cheeseburgers", price: 19000, image: "/foods/ramen.jpeg" }
      ]
    },

    {
      id: 'r8',
      name: 'Warung Nasi Goreng',
      category: 'Rice',
      rating: 4.5,
      picture: '/foods/nasgor.jpeg',
      address: 'Jl. Kenangan No.4',
      menu: [
        { id: 401, name: "Nasi Goreng", price: 22000, image: "/foods/nasgor.jpeg" },
        { id: 402, name: "Nasi Goreng Spesial", price: 28000, image: "/foods/nasgor.jpeg" }
      ]
    },

    {
      id: 'r9',
      name: 'Ayam Goreng Pak Gembus',
      category: 'Ayam',
      rating: 4.6,
      picture: '/foods/ayamgeprek.jpeg',
      address: 'Jl. Merdeka No.1',
      menu: [
        { id: 101, name: "Ayam Gepuk pak gembus", price: 28000, image: "/foods/ayamgembus.jpeg" },
        { id: 102, name: "Sate Ayam", price: 27000, image: "/foods/sateaym.jpeg" },
        { id: 103, name: "Sate Taichan", price: 36000, image: "/foods/satetaichan.jpeg" }
      ]
    },

  ])

  const searchRestaurants = (query) => {
    if (!query || !query.trim()) return restaurants.value
    const q = query.trim().toLowerCase()
    return restaurants.value.filter(r => {
      if (r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)) return true
      return r.menu.some(m => m.name.toLowerCase().includes(q))
    })
  }

  const getRestaurantById = (id) => {
    return restaurants.value.find(r => r.id === id) || null
  }

  // ==================== CART METHODS ====================
  const addToCart = (item, qty = 1, restaurantId = null) => {
    const existing = cart.value.find(i => i.id === item.id)
    if (existing) existing.qty += qty
    else cart.value.push({ ...item, qty, restaurantId })
    saveUserData()
  }

  const removeFromCart = (id) => { cart.value = cart.value.filter(i => i.id !== id); saveUserData() }
  const increaseQty = (id) => { const i = cart.value.find(i => i.id === id); if (i) { i.qty++; saveUserData() } }
  const decreaseQty = (id) => {
    const i = cart.value.find(i => i.id === id)
    if (i) {
      if (i.qty > 1) i.qty--
      else cart.value = cart.value.filter(x => x.id !== id)
      saveUserData()
    }
  }

  const totalPrice = computed(() => cart.value.reduce((sum, i) => sum + i.price * i.qty, 0))

  // ==================== ORDERS ====================
  const addOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      username: user.value?.username,
      date: new Date().toLocaleString(),
      items: cart.value.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price, restaurantId: i.restaurantId })),
      total: totalPrice.value,
      payment: orderData?.payment || "COD",
      statusPembayaran: orderData?.statusPembayaran || (orderData?.payment === 'cod' ? 'pending' : 'paid'),
      buktiTransfer: orderData?.buktiTransfer || null,
      splitPayment: orderData?.splitPayment || null,
      alamatPengiriman: orderData?.address || (user.value?.addresses?.[0] || "Belum pilih alamat"),
      delivery: {
        eta: orderData?.delivery?.eta || "30–45 menit",
        status: orderData?.delivery?.status || "Sedang diproses"
      },
      meta: {
        bank: orderData?.bank || null,
        ewallet: orderData?.ewallet || null
      }
    }
    orders.value.push(newOrder)
    cart.value = []
    saveUserData()
  }

  const payCOD = (orderId) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.statusPembayaran = "paid"
      saveUserData()
    }
  }

  const hasPurchased = (foodId, username) => {
    return orders.value.some(o =>
      o.username === username && o.items.some(i => i.id === foodId) && o.statusPembayaran === 'paid'
    )
  }

  // ==================== FAVORITES ====================
  const toggleFavorite = (food) => {
    const exists = favorites.value.find(f => f.id === food.id)
    if (exists) favorites.value = favorites.value.filter(f => f.id !== food.id)
    else favorites.value.push(food)
    saveUserData()
  }

  const isFavorite = (foodId) => favorites.value.some(f => f.id === foodId)

  // ==================== REVIEWS ====================
  const reviews = ref(JSON.parse(localStorage.getItem("reviews")) || [])

  const addReview = (foodId, username, rating, comment) => {
    reviews.value.push({ foodId, username, rating, comment, date: new Date().toLocaleString() })
    localStorage.setItem("reviews", JSON.stringify(reviews.value))
  }

  const getReviews = (foodId) => reviews.value.filter(r => r.foodId === foodId)

  const getAverageRating = (foodId) => {
    const r = getReviews(foodId)
    if (!r.length) return 0
    return (r.reduce((sum, i) => sum + i.rating, 0) / r.length).toFixed(1)
  }

  if (user.value?.username) loadUserData(user.value.username)

  return {
    user, isLoggedIn, login, logout, updateUserProfile,
    restaurants, searchRestaurants, getRestaurantById,
    cart, addToCart, removeFromCart, increaseQty, decreaseQty, totalPrice,
    orders, addOrder, payCOD, hasPurchased,
    favorites, toggleFavorite, isFavorite,
    reviews, addReview, getReviews, getAverageRating
  }
})
