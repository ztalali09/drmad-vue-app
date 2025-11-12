<template>
  <div>
    <h1>Payer une commande</h1>
    
    <label>UUID de la commande:</label>
    <input v-model="orderUuid" />
    
    <button @click="payOrder">Payer</button>
  </div>
</template>

<script setup>
import {ref, onMounted} from "vue";
import {useRouter} from "vue-router";
import {useShopStore} from "@/stores/shop.js";
import ShopService from "@/services/shop.service.js";

const props = defineProps({
  orderId: String
})

const shopStore = useShopStore()
const router = useRouter()
const orderUuid = ref('')

onMounted(() => {
  if (props.orderId) {
    orderUuid.value = props.orderId
  }
})

async function payOrder() {
  if (!shopStore.shopUser) return
  if (!orderUuid.value) {
    alert('UUID de commande requis')
    return
  }
  
  let response = await ShopService.payOrder(orderUuid.value, shopStore.shopUser._id)
  if (response.error === 0) {
    router.push('/shop/orders')
  } else {
    alert(response.data)
  }
}
</script>

<style scoped>
</style>

