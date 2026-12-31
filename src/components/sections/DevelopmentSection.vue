<script setup>
import DevelopmentCard from '../cards/DevelopmentCard.vue'
import FeaturedCard from '../cards/FeaturedCard.vue'
import { collectionHighlights, featuredCards, rulebookUrl } from '../../data/siteContent.js'
</script>

<template>
  <section id="universo" class="universe-section section-pad">
    <div class="page-width">
      <div class="universe-heading">
        <div>
          <p class="eyebrow"><span class="eyebrow-line"></span> Catálogo del juego</p>
          <h2>Un catálogo en <em>expansión.</em></h2>
        </div>
        <p class="universe-intro">
          El catálogo reúne 150 cartas: 102 del juego base y 48 de la primera expansión. La muestra
          visual de abajo corresponde al juego base; las cartas de la expansión aún no están
          incluidas en la galería.
        </p>
      </div>

      <div class="development-grid">
        <DevelopmentCard
          v-for="highlight in collectionHighlights"
          :key="highlight.number"
          :item="highlight"
        />
      </div>

      <div class="collection-showcase">
        <div class="showcase-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line"></span> Muestra del juego base</p>
            <h3>Algunas cartas de la primera fase.</h3>
          </div>
          <p>Seis ejemplos de los distintos tipos entre las 102 cartas del juego base.</p>
        </div>

        <div class="featured-cards-grid">
          <FeaturedCard v-for="card in featuredCards" :key="card.name" :card="card" />
        </div>

        <a class="dark-link rulebook-link" :href="rulebookUrl" target="_blank" rel="noreferrer">
          Lee el reglamento completo (PDF)
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path d="M4 10h12m-5-5 5 5-5 5" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>
