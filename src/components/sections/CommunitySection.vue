<script setup>
import BrandMark from '../brand/BrandMark.vue'
import { facebookUrl } from '../../data/siteContent.js'
</script>

<template>
  <section id="comunidad" class="community-section">
    <div class="community-pattern" aria-hidden="true"></div>
    <div class="page-width community-inner">
      <div class="community-seal" aria-hidden="true">
        <span>LA ARENA</span>
        <BrandMark />
        <span>TE ESPERA</span>
      </div>
      <p class="eyebrow"><span class="eyebrow-line"></span> Comunidad y novedades</p>
      <h2>Sigue el proyecto <em>en Facebook.</em></h2>
      <p class="community-copy">
        Visita la página oficial para conocer anuncios y novedades de Máscaras vs Cabelleras TCG.
      </p>
      <a class="button button-light" :href="facebookUrl" target="_blank" rel="noreferrer">
        Visitar Facebook oficial
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <path d="M4 10h12m-5-5 5 5-5 5" />
        </svg>
      </a>
    </div>
  </section>
</template>
