<template>
  <div>
    <h1>Welcome to DrMad app</h1>
    <NavBar :titles="menuItems" @menu-clicked="goTo" />
    <router-view></router-view>
  </div>
</template>

<script setup>
import {onMounted, computed} from "vue";
import {useRouter} from "vue-router";
import {useShopStore} from "@/stores/shop.js";
import NavBar from "@/components/NavBar.vue";

const shopStore = useShopStore()
const router = useRouter()

const menuItems = computed(() => {
  if (shopStore.shopUser) {
    return [
      {text: "Logout", color: "red"},
      {text: "Acheter", color: "blue"},
      {text: "Payer", color: "green"},
      {text: "Mes commandes", color: "orange"},
      {text: "Viruses", color: "purple"},
      {text: "Compte bancaire", color: "brown"}
    ]
  } else {
    return [
      {text: "Login", color: "blue"},
      {text: "Viruses", color: "purple"},
      {text: "Compte bancaire", color: "brown"}
    ]
  }
})

const routes = computed(() => {
  if (shopStore.shopUser) {
    return ['/shop', '/shop/buy', '/shop/pay', '/shop/orders', '/shop/items', '/bank/account']
  } else {
    return ['/shop/login', '/shop/items', '/bank/account']
  }
})

function goTo(linkIndex) {
  if (shopStore.shopUser && linkIndex === 0) {
    shopStore.logout()
    router.push('/shop/home')
  } else {
    router.push(routes.value[linkIndex])
  }
}

onMounted(() => {
  shopStore.getAllViruses()
})
</script>

<style scoped></style>
