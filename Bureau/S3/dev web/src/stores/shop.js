import { ref } from 'vue'
import { defineStore } from 'pinia'

import ShopService from '@/services/shop.service'

export const useShopStore = defineStore('shop', () => {

  const viruses = ref([])
  const shopUser = ref(null)
  const basket = ref({items: []})
  const orders = ref([])

  async function shopLogin(data) {
    let response = await ShopService.shopLogin(data)
    if (response.error === 0) {
      shopUser.value = response.data
      await loadBasket()
      await loadOrders()
    }
    else {
      alert(response.data)
    }
  }

  function logout() {
    shopUser.value = null
    basket.value = {items: []}
    orders.value = []
  }

  async function getAllViruses() {
    let response = await ShopService.getAllViruses()
    if (response.error === 0) {
      viruses.value = response.data
    }
  }

  async function loadBasket() {
    if (!shopUser.value) return
    let response = await ShopService.getBasket(shopUser.value._id)
    if (response.error === 0) {
      basket.value = response.data
    }
  }

  async function addToBasket(itemId, amount) {
    if (!shopUser.value) return
    
    let existingItem = basket.value.items.find(i => i.item === itemId)
    if (existingItem) {
      existingItem.amount += amount
    } else {
      basket.value.items.push({item: itemId, amount: amount})
    }
    
    await ShopService.updateBasket(shopUser.value._id, basket.value)
  }

  async function removeFromBasket(itemId) {
    if (!shopUser.value) return
    basket.value.items = basket.value.items.filter(i => i.item !== itemId)
    await ShopService.updateBasket(shopUser.value._id, basket.value)
  }

  async function clearBasket() {
    if (!shopUser.value) return
    basket.value = {items: []}
    await ShopService.updateBasket(shopUser.value._id, basket.value)
  }

  async function loadOrders() {
    if (!shopUser.value) return
    let response = await ShopService.getOrders(shopUser.value._id)
    if (response.error === 0) {
      orders.value = response.data
      if (shopUser.value) {
        shopUser.value.orders = response.data
      }
    }
  }

  async function cancelOrder(orderUuid) {
    if (!shopUser.value) return
    let response = await ShopService.cancelOrder(orderUuid, shopUser.value._id)
    if (response.error === 0) {
      await loadOrders()
    }
  }

  return { 
    viruses, 
    shopUser, 
    basket,
    orders,
    shopLogin, 
    logout,
    getAllViruses,
    loadBasket,
    addToBasket,
    removeFromBasket,
    clearBasket,
    loadOrders,
    cancelOrder
  }
})
