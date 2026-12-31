<script setup>
import MaskCard from '../illustrations/MaskCard.vue'
import { facebookUrl } from '../../data/siteContent.js'
</script>

<template>
  <section id="inicio" class="hero">
    <div class="hero-grid-pattern" aria-hidden="true"></div>
    <div class="hero-inner page-width">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span> La lucha libre llega a la mesa</p>
        <h1>Máscaras <span>vs</span><br />Cabelleras</h1>
        <p class="hero-description">
          Un juego de cartas coleccionables inspirado en la pasión, el drama y el espectáculo de la
          lucha libre mexicana.
        </p>
        <p class="hero-note">
          Un proyecto independiente en desarrollo. El cuadrilátero apenas empieza a tomar forma.
        </p>
        <div class="hero-actions">
          <a class="button button-primary" href="#proyecto">
            Descubre el proyecto
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12m-5-5 5 5-5 5" />
            </svg>
          </a>
          <a class="text-link" :href="facebookUrl" target="_blank" rel="noreferrer">
            Visita nuestra página
          </a>
        </div>
        <div class="development-status">
          <span class="status-dot"></span>
          <span>El proyecto está en desarrollo</span>
        </div>
      </div>

      <div class="hero-art" role="img" aria-label="Dos máscaras originales frente a frente">
        <div class="art-orbit art-orbit-one"></div>
        <div class="art-orbit art-orbit-two"></div>
        <div class="art-label art-label-top">El honor se juega en el ring</div>
        <div class="mask-pair">
          <MaskCard variant="red" index="01 / IDENTIDAD" caption="Máscara" />
          <MaskCard variant="gold" index="02 / LEYENDA" caption="Cabellera" />
        </div>
        <div class="art-label art-label-bottom">
          <span>Dos identidades</span>
          <span class="art-label-divider"></span>
          <span>Un mismo ring</span>
        </div>
        <span class="art-stamp">EN<br />DESARROLLO</span>
      </div>
    </div>
    <a class="scroll-cue" href="#proyecto">
      <span>Desliza para descubrir</span>
      <span class="scroll-cue-line"></span>
    </a>
  </section>
</template>
