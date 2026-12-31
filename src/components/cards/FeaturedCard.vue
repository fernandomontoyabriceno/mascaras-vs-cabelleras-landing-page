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
    <div class="featured-card-visual">
      <img
        class="featured-card-image"
        :src="card.image"
        :alt="card.alt"
        width="1818"
        height="2576"
        loading="lazy"
        decoding="async"
      />
    </div>
    <div class="featured-card-copy">
      <span>{{ card.type }}</span>
      <h3>{{ card.name }}</h3>
    </div>
  </article>
</template>
