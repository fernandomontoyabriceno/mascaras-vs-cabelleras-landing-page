<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    required: true,
    validator: (value) => ['red', 'gold'].includes(value),
  },
  index: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    required: true,
  },
})

const seamPath = computed(() =>
  props.variant === 'red'
    ? 'm110 20 1 217m-61-61 60-49 61 49'
    : 'm110 20-1 217m61-61-60-49-61 49',
)

const detailPath = computed(() =>
  props.variant === 'red'
    ? 'm110 52-13 30 13 13 13-13-13-30Zm-46 97 23 10m69-10-23 10m-48 24 25-8 25 8-25 16-25-16Z'
    : 'm110 52 13 30-13 13-13-13 13-30Zm46 97-23 10m-69-10 23 10m48 24-25-8-25 8 25 16 25-16Z',
)
</script>

<template>
  <div class="mask-card" :class="`mask-card-${variant}`">
    <span class="mask-card-index">{{ index }}</span>
    <svg class="lucha-mask" viewBox="0 0 220 270" fill="none" aria-hidden="true">
      <path
        class="mask-outline"
        d="M110 15 178 45l18 55-16 83-70 70-70-70-16-83 18-55 68-30Z"
      />
      <path
        class="mask-panel"
        d="m110 20 62 28 14 51-15 78-61 61-61-61-15-78 14-51 62-28Z"
      />
      <path class="mask-seam" :d="seamPath" />
      <path
        class="mask-eye"
        d="m62 101 38 13-27 21-19-13 8-21Zm96 0-38 13 27 21 19-13-8-21Z"
      />
      <path class="mask-detail" :d="detailPath" />
      <path
        class="mask-highlight"
        d="m43 74 17-28m117 28-17-28M62 181l17 22m79-22-17 22"
      />
    </svg>
    <span class="mask-card-caption">{{ caption }}</span>
  </div>
</template>
