<template>
  <div>
    <div v-if="basketItems.length === 0">
      <p>Panier vide</p>
    </div>
    <div v-else>
      <CheckedList
        :data="basketItems"
        :fields="['name', 'price', 'amount']"
        :itemCheck="false"
        :checked="[]"
        :itemAmount="false"
        :itemButton="{ show: true, text: 'Supprimer' }"
        :listButton="{ show: true, text: 'Vider le panier' }"
        @item-button-clicked="removeItem"
        @list-button-clicked="clearBasket"
      />
      <p>Total: {{ total }}€</p>
      <button @click="createOrder">Acheter</button>
    </div>
  </div>
</template>

<script setup>
import {onMounted, computed} from "vue";
import {useRouter} from "vue-router";
import {useShopStore} from "@/stores/shop.js";
import ShopService from "@/services/shop.service.js";
import CheckedList from "@/components/CheckedList.vue";

const shopStore = useShopStore()
const router = useRouter()

const basketItems = computed(() => {
  return shopStore.basket.items.map(basketItem => {
    const virus = shopStore.viruses.find(v => v._id === basketItem.item)
    if (!virus) return null
    
    let itemTotal = virus.price * basketItem.amount
    if (virus.promotion && virus.promotion.length > 0) {
      for (let promo of virus.promotion) {
        if (basketItem.amount >= promo.amount) {
          itemTotal = itemTotal * (1 - promo.discount / 100)
        }
      }
    }
    
    return {
      _id: virus._id,
      name: virus.name,
      price: virus.price,
      amount: basketItem.amount,
      total: itemTotal
    }
  }).filter(item => item !== null)
})

const total = computed(() => {
  return basketItems.value.reduce((sum, item) => sum + item.total, 0)
})

onMounted(() => {
  shopStore.loadBasket()
})

function removeItem(idx) {
  const item = basketItems.value[idx]
  shopStore.removeFromBasket(item._id)
}

function clearBasket() {
  shopStore.clearBasket()
}

async function createOrder() {
  if (!shopStore.shopUser) return
  if (shopStore.basket.items.length === 0) return
  
  let response = await ShopService.orderBasket(shopStore.shopUser._id, shopStore.basket)
  if (response.error === 0) {
    alert(`Commande créée avec l'UUID: ${response.data.uuid}`)
    await shopStore.clearBasket()
    router.push(`/shop/pay/${response.data.uuid}`)
  } else {
    alert(response.data)
  }
}
</script>

<style scoped>
</style>

