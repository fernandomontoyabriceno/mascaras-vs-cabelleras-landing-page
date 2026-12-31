<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="value-card">
    <span class="value-number">{{ item.number }}</span>
    <div class="value-icon" :class="`value-icon-${item.icon}`" aria-hidden="true">
      <svg v-if="item.icon === 'mask'" viewBox="0 0 48 48" fill="none">
        <path d="M24 4 42 12v13c0 10-7.7 16-18 20C13.7 41 6 35 6 25V12l18-8Z" />
        <path d="m12 18 10 3-4 6-8-3m26-6-10 3 4 6 8-3M18 34l6-4 6 4" />
      </svg>
      <svg v-else-if="item.icon === 'rivalry'" viewBox="0 0 48 48" fill="none">
        <path
          d="M7 9h15v12H7zM26 27h15v12H26zM22 15h5a8 8 0 0 1 8 8v4M26 33h-5a8 8 0 0 1-8-8v-4"
        />
        <path d="m31 23 4 4 4-4M17 25l-4-4-4 4" />
      </svg>
      <svg v-else viewBox="0 0 48 48" fill="none">
        <path d="M6 17 24 8l18 9-18 9-18-9Z" />
        <path d="M6 24 24 33l18-9M6 31l18 9 18-9M11 20v8m26-8v8" />
      </svg>
    </div>
    <h3>{{ item.title }}</h3>
    <p>{{ item.description }}</p>
  </article>
</template>
