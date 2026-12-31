<script setup>
import DevelopmentCard from '../cards/DevelopmentCard.vue'
import { developmentAreas } from '../../data/siteContent.js'
</script>

<template>
  <section id="universo" class="universe-section section-pad">
    <div class="page-width">
      <div class="universe-heading">
        <div>
          <p class="eyebrow"><span class="eyebrow-line"></span> El universo toma forma</p>
          <h2>Esto apenas <em>comienza.</em></h2>
        </div>
        <p class="universe-intro">
          El juego sigue en desarrollo. Estas son algunas de las piezas que estamos preparando para
          compartir.
        </p>
      </div>

      <div class="development-grid">
        <DevelopmentCard
          v-for="area in developmentAreas"
          :key="area.number"
          :item="area"
        />
      </div>
    </div>
  </section>
</template>
