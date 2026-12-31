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
          El catálogo supera las 120 cartas y sigue creciendo con nuevas incorporaciones. Consulta
          abajo una muestra y los productos que ofrece el creador.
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
            <p class="eyebrow"><span class="eyebrow-line"></span> Cartas destacadas</p>
            <h3>Conoce algunas cartas del juego.</h3>
          </div>
          <p>Una muestra de los distintos tipos de cartas que construyen cada estrategia.</p>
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
