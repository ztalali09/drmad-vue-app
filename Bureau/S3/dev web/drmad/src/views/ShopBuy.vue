<template>
  <div style="display: flex;">
    <div style="flex: 1;">
      <h2>Articles disponibles</h2>
      <ItemsList />
    </div>
    <div style="flex: 1;">
      <h2>Panier</h2>
      <BasketList />
    </div>
  </div>
</template>

<script setup>
import ItemsList from "@/components/ItemsList.vue";
import BasketList from "@/components/BasketList.vue";
</script>

<style scoped>
</style>

