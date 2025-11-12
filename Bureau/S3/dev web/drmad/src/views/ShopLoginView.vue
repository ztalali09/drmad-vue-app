<template>
  <div>
    <h1>Login</h1>

    <span>login</span><input type="text" v-model="login">
    <span>password</span><input type="password" v-model="password">
    <button @click="handleLogin">Login</button>
  </div>

</template>

<script setup>
import {ref} from "vue";
import {useRouter} from "vue-router";
import {useShopStore} from "@/stores/shop.js";

const login = ref('')
const password = ref('')
const shopStore = useShopStore()
const router = useRouter()

async function handleLogin() {
  await shopStore.shopLogin({login: login.value, password: password.value})
  if (shopStore.shopUser) {
    router.push('/shop/buy')
  }
}
</script>
