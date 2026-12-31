<script setup>
defineProps({
  card: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="featured-card">
    <img
      class="featured-card-image"
      :src="card.image"
      :alt="card.alt"
      width="519"
      height="717"
      loading="lazy"
      decoding="async"
    />
    <div class="featured-card-copy">
      <span>{{ card.type }}</span>
      <h3>{{ card.name }}</h3>
    </div>
  </article>
</template>
