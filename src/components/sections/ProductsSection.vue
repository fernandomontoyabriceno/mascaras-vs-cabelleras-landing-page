<script setup>
import { facebookUrl, productOffers, retailStore, retailStoreUrl } from '../../data/siteContent.js'
</script>

<template>
  <section id="productos" class="products-section section-pad">
    <div class="page-width">
      <div class="products-heading">
        <p class="eyebrow"><span class="eyebrow-line"></span> Presentaciones del juego</p>
        <h2>Elige tu forma de <em>entrar a la arena.</em></h2>
        <p>
          Estos son los formatos compartidos por el creador. Consulta precios, disponibilidad,
          envíos y pedidos en la página oficial de Facebook.
        </p>
      </div>

      <div class="product-grid">
        <article
          v-for="offer in productOffers"
          :key="`${offer.name}-${offer.variant}`"
          class="product-card"
        >
          <div class="product-card-heading">
            <div>
              <span class="product-variant">{{ offer.variant }}</span>
              <h3>{{ offer.name }}</h3>
            </div>
          </div>
          <p class="product-includes-label">Incluye</p>
          <ul class="product-includes">
            <li v-for="item in offer.includes" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>

      <div class="product-contact-options">
        <article class="product-contact-card">
          <span class="product-contact-label">Página oficial del proyecto</span>
          <h3>Precios y pedidos</h3>
          <p>Consulta disponibilidad, precios y condiciones actuales directamente en Facebook.</p>
          <a class="button button-primary" :href="facebookUrl" target="_blank" rel="noreferrer">
            Consultar en Facebook
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12m-5-5 5 5-5 5" />
            </svg>
          </a>
        </article>

        <article class="product-contact-card">
          <span class="product-contact-label">Punto de venta · Torreón, Coahuila</span>
          <h3>{{ retailStore }}</h3>
          <p>Consulta directamente con la tienda si tiene el juego y sus condiciones actuales.</p>
          <a class="button button-secondary" :href="retailStoreUrl" target="_blank" rel="noreferrer">
            Ver página de la tienda
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12m-5-5 5 5-5 5" />
            </svg>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
