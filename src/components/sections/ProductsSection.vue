<script setup>
import {
  facebookUrl,
  paymentMethod,
  productOffers,
  retailStore,
  retailStoreUrl,
  shippingOptions,
} from '../../data/siteContent.js'
</script>

<template>
  <section id="productos" class="products-section section-pad">
    <div class="page-width">
      <div class="products-heading">
        <p class="eyebrow"><span class="eyebrow-line"></span> Productos y precios</p>
        <h2>Elige tu forma de <em>entrar a la arena.</em></h2>
        <p>Precios compartidos por el creador. La venta directa está temporalmente sin existencias.</p>
      </div>

      <div class="product-stock-notice" role="status">
        <span class="status-dot status-dot-unavailable"></span>
        <div>
          <strong>Sin existencias directas por el momento</strong>
          <p>Consulta por reposiciones antes de hacer un pedido.</p>
        </div>
      </div>

      <div class="product-grid">
        <article v-for="offer in productOffers" :key="`${offer.name}-${offer.price}`" class="product-card">
          <div class="product-card-heading">
            <div>
              <span class="product-variant">{{ offer.variant }}</span>
              <h3>{{ offer.name }}</h3>
            </div>
            <strong class="product-price">{{ offer.price }}</strong>
          </div>
          <p class="product-includes-label">Incluye</p>
          <ul class="product-includes">
            <li v-for="item in offer.includes" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>

      <div class="sales-details">
        <article class="sales-detail">
          <h3>Envíos</h3>
          <div v-for="option in shippingOptions" :key="option.name" class="shipping-option">
            <strong>{{ option.name }}</strong>
            <p>{{ option.description }}</p>
          </div>
        </article>
        <article class="sales-detail">
          <h3>Pago</h3>
          <p>{{ paymentMethod }}</p>
          <p>Para pedidos y consultas, escribe por Facebook.</p>
        </article>
        <article class="sales-detail">
          <h3>Punto de venta</h3>
          <p>
            <a class="store-link" :href="retailStoreUrl" target="_blank" rel="noreferrer">
              {{ retailStore }}
            </a>
          </p>
          <p>Torreón, Coahuila. Confirma existencias directamente con la tienda.</p>
        </article>
      </div>

      <a class="button button-primary product-contact" :href="facebookUrl" target="_blank" rel="noreferrer">
        Preguntar por reposiciones en Facebook
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <path d="M4 10h12m-5-5 5 5-5 5" />
        </svg>
      </a>
    </div>
  </section>
</template>
