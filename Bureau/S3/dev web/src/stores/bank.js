import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import BankService from '@/services/bankaccount.service.js'

export const useBankStore = defineStore('bank', () => {
  const accountAmount = ref(0)
  const accountTransactions = ref([])
  const loading = ref(false)
  const error = ref(null)
  const accountNumberState = ref(0)

  // Getters
  const hasTransactions = computed(() => accountTransactions.value.length > 0)
  const totalTransactions = computed(() => accountTransactions.value.length)

  // Actions
  async function getAccountAmount(accountNumber) {
    loading.value = true
    error.value = null
    
    try {
      const response = await BankService.getAccountAmount(accountNumber)
      
      if (response.error === 0) {
        accountAmount.value = response.data
        accountNumberState.value = 1
        return true
      } else {
        error.value = response.data
        accountNumberState.value = -1
        return false
      }
    } catch (err) {
      error.value = 'Erreur lors de la récupération du solde'
      accountNumberState.value = -1
      return false
    } finally {
      loading.value = false
    }
  }

  async function getAccountTransactions(accountNumber) {
    loading.value = true
    error.value = null
    
    try {
      const response = await BankService.getAccountTransactions(accountNumber)
      
      if (response.error === 0) {
        accountTransactions.value = response.data
        accountNumberState.value = 1
        return true
      } else {
        error.value = response.data
        accountNumberState.value = -1
        return false
      }
    } catch (err) {
      error.value = 'Erreur lors de la récupération des transactions'
      accountNumberState.value = -1
      return false
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  function reset() {
    accountAmount.value = 0
    accountTransactions.value = []
    error.value = null
    accountNumberState.value = 0
  }

  return {
    accountAmount,
    accountTransactions,
    loading,
    error,
    accountNumberState,
    hasTransactions,
    totalTransactions,
    getAccountAmount,
    getAccountTransactions,
    clearError,
    reset
  }
})


