<script setup>
import BrandMark from '../brand/BrandMark.vue'
import { facebookUrl } from '../../data/siteContent.js'
</script>

<template>
  <header class="site-header">
    <a class="brand" href="#inicio" aria-label="Máscaras vs Cabelleras TCG, inicio">
      <span class="brand-mark" aria-hidden="true">
        <BrandMark />
      </span>
      <span class="brand-name">
        <strong>Máscaras</strong>
        <span>vs Cabelleras <b>TCG</b></span>
      </span>
    </a>

    <nav class="main-nav" aria-label="Navegación principal">
      <a href="#proyecto">El proyecto</a>
      <a href="#universo">Colección</a>
      <a href="#productos">Productos</a>
      <a href="#como-jugar">Cómo jugar</a>
      <a href="#comunidad">Comunidad</a>
    </nav>

    <a class="header-link" :href="facebookUrl" target="_blank" rel="noreferrer">
      <span>Síguenos</span>
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor">
        <path
          d="M11.5 3h5.5v5.5h-2V6.4l-7.3 7.3-1.4-1.4L13.6 5H11.5V3ZM4 5h5v2H6v7h7v-3h2v5H4V5Z"
        />
      </svg>
    </a>
  </header>
</template>
