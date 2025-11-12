<template>
  <div class="checked-list">
    <div v-for="(item, index) in data" :key="index" class="list-item">
      <div class="item-content">
        <input 
          v-if="itemCheck" 
          type="checkbox" 
          class="item-checkbox"
          :checked="checked[index]"
          @change="$emit('checked-changed', index)"
        />
        <div class="item-fields">
          <span v-for="(field, fieldIndex) in fields" :key="fieldIndex" :class="['field', field === 'promotionText' ? 'promo-text' : '']">
            <strong v-if="fieldIndex === 0">{{ item[field] }}</strong>
            <span v-else>{{ item[field] }}</span>
            <span v-if="fieldIndex < fields.length - 1"> - </span>
          </span>
        </div>
        <input 
          v-if="itemAmount" 
          type="number" 
          class="item-amount"
          v-model.number="amounts[index]"
          min="1"
        />
        <button 
          v-if="itemButton.show" 
          class="item-button"
          @click="handleItemClick(index)"
        >
          {{ itemButton.text }}
        </button>
      </div>
    </div>
    <div v-if="listButton.show" class="list-button-container">
      <button 
        class="list-button"
        @click="handleListClick()"
      >
        {{ listButton.text }}
      </button>
    </div>
  </div>
</template>

<script setup>
import {ref, watch} from "vue";

const props = defineProps({
  data: Array,
  fields: Array,
  itemCheck: Boolean,
  checked: Array,
  itemAmount: Boolean,
  itemButton: Object,
  listButton: Object
})

const amounts = ref([])

watch(() => props.data, (newData) => {
  amounts.value = new Array(newData.length).fill(1)
}, {immediate: true})

function handleItemClick(index) {
  if (props.itemAmount) {
    emit('item-button-clicked', index, amounts.value[index] || 1)
  } else {
    emit('item-button-clicked', index)
  }
}

function handleListClick() {
  if (props.itemAmount) {
    let selected = []
    for (let i = 0; i < props.data.length; i++) {
      if (props.checked[i]) {
        selected.push({index: i, amount: amounts.value[i] || 1})
      }
    }
    emit('list-button-clicked', selected)
  } else {
    emit('list-button-clicked')
  }
}

const emit = defineEmits(['checked-changed', 'item-button-clicked', 'list-button-clicked'])
</script>

<style scoped>
.checked-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.list-item {
  padding: 0.8rem;
  background-color: var(--color-background-soft);
  border-radius: 6px;
  border: 1px solid var(--color-border);
}

.item-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.item-checkbox {
  flex-shrink: 0;
  margin: 0;
}

.item-fields {
  flex: 1;
  min-width: 200px;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  align-items: center;
}

.field {
  display: inline-block;
}

.promo-text {
  color: #e74c3c;
}

.item-amount {
  width: 80px;
  margin: 0;
  flex-shrink: 0;
}

.item-button {
  flex-shrink: 0;
  margin: 0;
  white-space: nowrap;
}

.list-button-container {
  margin-top: 1rem;
  display: flex;
  justify-content: center;
}

.list-button {
  margin: 0;
}
</style>

