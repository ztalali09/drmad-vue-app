<template>
  <div>
    <h1>Les virus</h1>
    
    <span>Filtres :</span>
    <label for="filterpriceactive">par prix</label>
    <input type="checkbox" v-model="filterPriceActive" id="filterpriceactive">
    <label for="filternameactive">par nom</label>
    <input type="checkbox" v-model="filterNameActive" id="filternameactive">
    <label for="filterstockactive">par stock</label>
    <input type="checkbox" v-model="filterStockActive" id="filterstockactive">
    
    <hr />
    
    <div v-if="filterPriceActive">
      <label for="filterprice">prix inférieur à : </label>
      <input v-model.number="priceFilter" type="number" id="filterprice">
    </div>
    
    <div v-if="filterNameActive">
      <label for="filtername">nom contenant : </label>
      <input v-model="nameFilter" id="filtername">
    </div>
    
    <div v-if="filterStockActive">
      <label for="filterstock">en stock</label>
      <input type="checkbox" v-model="stockFilter" id="filterstock">
    </div>
    
    <CheckedList
      :data="filteredViruses"
      :fields="['name', 'price']"
      :itemCheck="true"
      :checked="checkedList"
      :itemButton="{ show: true, text: 'Détails' }"
      :listButton="{ show: true, text: 'Afficher sélection' }"
      @checked-changed="changeSelection"
      @item-button-clicked="showVirusDetails"
      @list-button-clicked="showSelectedViruses"
    />

  </div>
</template>

<script setup>
import {ref, computed, watch} from "vue";
import {useShopStore} from "@/stores/shop.js";
import CheckedList from "@/components/CheckedList.vue";

const shopStore = useShopStore()

const priceFilter = ref(0)
const nameFilter = ref('')
const stockFilter = ref(false)
const filterPriceActive = ref(false)
const filterNameActive = ref(false)
const filterStockActive = ref(false)

const selected = ref([])

const filterVirusesByPrice = computed(() => {
  if (!filterPriceActive.value) return shopStore.viruses
  if (!priceFilter.value || isNaN(priceFilter.value) || priceFilter.value <= 0) return []
  return shopStore.viruses.filter(v => v.price < priceFilter.value)
})

const filterVirusesByName = computed(() => {
  if (!filterNameActive.value) return shopStore.viruses
  if (!nameFilter.value) return shopStore.viruses
  return shopStore.viruses.filter(v => v.name.toLowerCase().includes(nameFilter.value.toLowerCase()))
})

const filterVirusesByStock = computed(() => {
  if (!filterStockActive.value) return []
  if (!stockFilter.value) return []
  return shopStore.viruses.filter(v => v.stock > 0)
})

const filteredViruses = computed(() => {
  let result = shopStore.viruses
  
  if (filterPriceActive.value && priceFilter.value > 0 && !isNaN(priceFilter.value)) {
    result = result.filter(v => v.price < priceFilter.value)
  }
  
  if (filterNameActive.value && nameFilter.value) {
    result = result.filter(v => v.name.toLowerCase().includes(nameFilter.value.toLowerCase()))
  }
  
  if (filterStockActive.value && stockFilter.value) {
    result = result.filter(v => v.stock > 0)
  }
  
  return result
})

const checkedList = computed(() => {
  return filteredViruses.value.map((virus, idx) => {
    const fullIndex = shopStore.viruses.findIndex(v => v._id === virus._id)
    return selected.value.includes(fullIndex)
  })
})

watch(filteredViruses, () => {
  const filteredIds = filteredViruses.value.map(v => v._id)
  selected.value = selected.value.filter(idx => {
    const virus = shopStore.viruses[idx]
    return virus && filteredIds.includes(virus._id)
  })
})

function changeSelection(idx) {
  const virus = filteredViruses.value[idx]
  const fullIndex = shopStore.viruses.findIndex(v => v._id === virus._id)
  
  if (selected.value.includes(fullIndex)) {
    const index = selected.value.indexOf(fullIndex)
    selected.value.splice(index, 1)
  } else {
    selected.value.push(fullIndex)
  }
}

function showVirusDetails(idx) {
  const virus = filteredViruses.value[idx]
  alert(`Nom: ${virus.name}\nStock: ${virus.stock}\nEn vente: ${virus.sold ? 'Oui' : 'Non'}`)
}

function showSelectedViruses() {
  const selectedNames = selected.value
    .map(idx => shopStore.viruses[idx])
    .filter(v => v)
    .map(v => v.name)
    .join(', ')
  
  if (selectedNames) {
    alert(`Virus sélectionnés: ${selectedNames}`)
  } else {
    alert('Aucun virus sélectionné')
  }
}
</script>
