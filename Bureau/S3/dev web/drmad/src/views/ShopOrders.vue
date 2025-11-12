<template>
  <div>
    <h1>Mes commandes</h1>
    
    <div v-if="shopStore.orders.length === 0">
      <p>Aucune commande</p>
    </div>
    
    <div v-for="order in shopStore.orders" :key="order.uuid">
      <p>UUID: {{ order.uuid }} - Montant: {{ order.total }}€ - Statut: {{ order.status }}</p>
      <button v-if="order.status === 'waiting_payment'" @click="goToPay(order.uuid)">Payer</button>
      <button v-if="order.status === 'waiting_payment'" @click="cancelOrder(order.uuid)">Annuler</button>
    </div>
  </div>
</template>

<script setup>
import {onMounted} from "vue";
import {useRouter} from "vue-router";
import {useShopStore} from "@/stores/shop.js";

const shopStore = useShopStore()
const router = useRouter()

onMounted(() => {
  shopStore.loadOrders()
})

function goToPay(orderUuid) {
  router.push(`/shop/pay/${orderUuid}`)
}

function cancelOrder(orderUuid) {
  shopStore.cancelOrder(orderUuid)
}
</script>

<style scoped>
</style>

