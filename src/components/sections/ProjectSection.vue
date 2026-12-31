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
        <h2>La lucha libre llega <em>a la mesa.</em></h2>
      </div>
      <div class="project-copy">
        <p>
          Máscaras vs Cabelleras TCG es un juego de cartas coleccionables inspirado en la pasión, el
          drama y el espectáculo de la lucha libre mexicana. Su creador no cuenta con existencias
          directas por el momento.
        </p>
        <p>
          El catálogo reúne 150 cartas: 102 del juego base y 48 de la primera expansión. Nuevas
          incorporaciones siguen en desarrollo.
        </p>
        <a class="dark-link" href="#universo">
          Explora la colección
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
