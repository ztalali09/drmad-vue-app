<template>
  <div>
    <CheckedList
      :data="displayData"
      :fields="['name', 'price', 'promotionText']"
      :itemCheck="true"
      :checked="checkedList"
      :itemAmount="true"
      :itemButton="{ show: true, text: 'Ajouter au panier' }"
      :listButton="{ show: true, text: 'Ajouter sélection au panier' }"
      @checked-changed="changeSelection"
      @item-button-clicked="addItemToBasket"
      @list-button-clicked="addSelectedToBasket"
    />
  </div>
</template>

<script setup>
import {ref, computed, watch} from "vue";
import {useShopStore} from "@/stores/shop.js";
import CheckedList from "@/components/CheckedList.vue";

const shopStore = useShopStore()
const selected = ref([])

const displayFields = computed(() => {
  return ['name', 'price']
})

const displayData = computed(() => {
  return shopStore.viruses.map(virus => {
    let promoText = ''
    if (virus.promotion && virus.promotion.length > 0) {
      promoText = 'Promos: ' + virus.promotion.map(p => `${p.discount}% dès ${p.amount}`).join(', ')
    }
    return {
      ...virus,
      promotionText: promoText
    }
  })
})

const checkedList = computed(() => {
  return displayData.value.map((virus, idx) => {
    return selected.value.includes(idx)
  })
})

function changeSelection(idx) {
  if (selected.value.includes(idx)) {
    const index = selected.value.indexOf(idx)
    selected.value.splice(index, 1)
  } else {
    selected.value.push(idx)
  }
}

function addItemToBasket(idx, amount) {
  const virus = displayData.value[idx]
  shopStore.addToBasket(virus._id, amount)
}

function addSelectedToBasket(selectedItems) {
  for (let item of selectedItems) {
    const virus = displayData.value[item.index]
    shopStore.addToBasket(virus._id, item.amount)
  }
  selected.value = []
}
</script>

<style scoped>
</style>

