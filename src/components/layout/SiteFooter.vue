<script setup>
import BrandMark from '../brand/BrandMark.vue'
import { facebookUrl } from '../../data/siteContent.js'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="page-width footer-inner">
      <a class="brand footer-brand" href="#inicio" aria-label="Máscaras vs Cabelleras TCG, inicio">
        <span class="brand-mark" aria-hidden="true">
          <BrandMark />
        </span>
        <span class="brand-name">
          <strong>Máscaras</strong>
          <span>vs Cabelleras <b>TCG</b></span>
        </span>
      </a>
      <p>Un proyecto independiente hecho con pasión por la lucha libre.</p>
      <div class="footer-meta">
        <span>© {{ currentYear }} Máscaras vs Cabelleras TCG</span>
        <a :href="facebookUrl" target="_blank" rel="noreferrer">Facebook</a>
      </div>
    </div>
  </footer>
</template>
