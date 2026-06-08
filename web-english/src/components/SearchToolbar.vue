<template>
  <div class="toolbar">
    <form class="search-form" @submit.prevent="emit('search', modelValue)">
      <span class="search-icon">Q</span>
      <input
        :value="modelValue"
        type="search"
        placeholder="Search records..."
        @input="handleInput"
      />
    </form>
    <button
      type="button"
      class="btn btn-add"
      @click="$emit('add')"
    >
      + Add New
    </button>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue', 'search', 'add'])

function handleInput(event) {
  const value = event.target.value
  emit('update:modelValue', value)
  emit('search', value)
}
</script>
