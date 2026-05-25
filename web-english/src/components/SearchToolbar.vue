<template>
  <div class="toolbar">
    <form class="search-form" @submit.prevent="$emit('search')">
      <input
        :value="modelValue"
        type="search"
        placeholder="Search..."
        @input="$emit('update:modelValue', $event.target.value)"
      />
    </form>
    <button type="button" class="btn btn-add">+ Add New</button>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: '' }
})

defineEmits(['update:modelValue', 'search'])
</script>
