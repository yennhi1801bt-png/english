<template>
  <div>
    <h2 class="page-heading">{{ heading }}</h2>
    <div class="placeholder-box">
      <p>Trang này sẽ được bổ sung trong phiên bản tiếp theo.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const heading = computed(() => route.meta.heading ?? route.meta.title ?? 'Page')
</script>
