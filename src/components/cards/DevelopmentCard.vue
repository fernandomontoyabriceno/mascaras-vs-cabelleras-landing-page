<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="development-card" :class="`development-card-${item.visual}`">
    <div class="development-card-top">
      <span class="development-index">{{ item.number }}</span>
      <span class="development-status-label">{{ item.status }}</span>
    </div>

    <div class="development-visual" aria-hidden="true">
      <template v-if="item.visual === 'art'">
        <span class="visual-star visual-star-one">✳</span>
        <span class="visual-star visual-star-two">✦</span>
        <div class="visual-card visual-card-back"></div>
        <div class="visual-card">
          <svg viewBox="0 0 100 120" fill="none">
            <path d="M50 8 83 23l8 28-8 38-33 23-33-23-8-38 8-28L50 8Z" />
            <path d="m28 49 18 6-12 11-10-6 4-11Zm44 0-18 6 12 11 10-6-4-11ZM50 27l-7 17 7 7 7-7-7-17Z" />
          </svg>
        </div>
      </template>

      <template v-else-if="item.visual === 'people'">
        <span class="spotlight spotlight-left"></span>
        <span class="spotlight spotlight-right"></span>
        <div class="rope rope-one"></div>
        <div class="rope rope-two"></div>
        <div class="ring-platform"></div>
        <div class="ring-mask">?</div>
      </template>

      <template v-else>
        <span class="game-spark game-spark-one">✦</span>
        <span class="game-spark game-spark-two">✳</span>
        <div class="game-token token-one">M</div>
        <div class="game-token token-two">V</div>
        <div class="game-token token-three">C</div>
        <span class="game-dash game-dash-one"></span>
        <span class="game-dash game-dash-two"></span>
      </template>
    </div>

    <div class="development-card-copy">
      <span class="card-category">{{ item.category }}</span>
      <h3>{{ item.title }}</h3>
      <p>{{ item.description }}</p>
    </div>
  </article>
</template>
