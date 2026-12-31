<script setup>
import ProjectHighlight from '../cards/ProjectHighlight.vue'
import BrandMark from '../brand/BrandMark.vue'
import { projectHighlights } from '../../data/siteContent.js'
</script>

<template>
  <section id="proyecto" class="project-section section-pad">
    <div class="page-width project-grid">
      <div class="section-heading">
        <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> El proyecto</p>
        <h2>Un homenaje al espectáculo <em>sobre el ring.</em></h2>
      </div>
      <div class="project-copy">
        <p>
          Máscaras vs Cabelleras TCG es un pequeño proyecto independiente que explora cómo llevar
          la emoción de la lucha libre mexicana al formato de un juego de cartas.
        </p>
        <p>
          Estamos dando forma al universo, sus personajes y la experiencia de juego. Por ahora,
          cada detalle está en construcción y queremos compartir ese camino contigo.
        </p>
        <a class="dark-link" href="#universo">
          Conoce lo que estamos creando
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path d="M4 10h12m-5-5 5 5-5 5" />
          </svg>
        </a>
      </div>
    </div>

    <div class="page-width creator-credit">
      <span class="creator-icon" aria-hidden="true">
        <BrandMark />
      </span>
      <div class="creator-copy">
        <span class="creator-label">Idea y creación</span>
        <h3>Jaime Francisco Montoya Briceño</h3>
        <p>Conocido también como <strong>James Darko</strong></p>
      </div>
      <span class="creator-role">Creador del<br />proyecto</span>
    </div>

    <div class="page-width values-grid">
      <ProjectHighlight
        v-for="highlight in projectHighlights"
        :key="highlight.number"
        :item="highlight"
      />
    </div>
  </section>
</template>
