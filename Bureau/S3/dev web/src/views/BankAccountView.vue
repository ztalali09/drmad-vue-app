<template>
  <div>
    <h1>Compte Bancaire</h1>

    <span>Numéro de compte</span><input v-model="number">
    <button @click="bankStore.getAccountAmount(number)" :disabled="!isValidAccount">Voir le solde</button>
    <button @click="bankStore.getAccountTransactions(number)" :disabled="!isValidAccount">Voir les transactions</button>
    <button @click="resetForm">Reset</button>
    
    <div v-if="bankStore.accountNumberState === 1">
      <p v-if="bankStore.accountAmount">Solde: {{ bankStore.accountAmount }}€</p>
      <ul v-if="bankStore.accountTransactions.length > 0">
        <li v-for="transaction in bankStore.accountTransactions" :key="transaction._id">
          Montant: {{ transaction.amount }}€ - Date: {{ formatDate(transaction.date.$date) }}
        </li>
      </ul>
    </div>
    <p v-if="bankStore.accountNumberState === -1">numéro de compte erroné</p>
  </div>

</template>

<script setup>
import {ref, computed} from "vue";
import {useBankStore} from "@/stores/bank.js";

const number = ref('')
const bankStore = useBankStore()

const isValidAccount = computed(() => {
  if (!number.value) return false
  const regex = /^[A-Z0-9]{22}-[0-9]{7}$/
  return regex.test(number.value)
})

function formatDate(dateString) {
  const date = new Date(dateString)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const year = date.getFullYear()
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${month}/${day}/${year} at ${hours}:${minutes}:${seconds}`
}

function resetForm() {
  number.value = ''
  bankStore.accountNumberState = 0
}

</script>
