<template>
  <div class="navbar">
    <button 
      v-for="(item, index) in titles" 
      :key="index"
      :class="`nav-button nav-${item.color}`"
      @click="$emit('menu-clicked', index)"
    >
      {{ item.text }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  titles: Array
})

defineEmits(['menu-clicked'])
</script>

<style scoped>
.navbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
  padding: 1rem;
  background-color: var(--color-background-soft);
  border-radius: 8px;
}

.nav-button {
  min-width: 120px;
}

.nav-red {
  background-color: #e74c3c !important;
}

.nav-red:hover {
  background-color: #c0392b !important;
}

.nav-blue {
  background-color: #3498db !important;
}

.nav-blue:hover {
  background-color: #2980b9 !important;
}

.nav-green {
  background-color: #2ecc71 !important;
}

.nav-green:hover {
  background-color: #27ae60 !important;
}

.nav-orange {
  background-color: #f39c12 !important;
}

.nav-orange:hover {
  background-color: #e67e22 !important;
}

.nav-purple {
  background-color: #9b59b6 !important;
}

.nav-purple:hover {
  background-color: #8e44ad !important;
}

.nav-brown {
  background-color: #795548 !important;
}

.nav-brown:hover {
  background-color: #6d4c41 !important;
}
</style>

