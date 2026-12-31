<script setup>
import { gameFacts, gameSteps, rulebookUrl } from '../../data/siteContent.js'
</script>

<template>
  <section id="como-jugar" class="game-basics-section section-pad">
    <div class="page-width">
      <div class="game-heading">
        <p class="eyebrow eyebrow-dark">
          <span class="eyebrow-line"></span>
          Lo esencial del reglamento
        </p>
        <h2>Una caída se gana en <em>el cuadrilátero.</em></h2>
        <p>
          Cada jugador protege su Empresa mientras despliega luchadores y administra sus recursos
          para agotar la baraja rival.
        </p>
      </div>

      <div class="game-facts" aria-label="Límites básicos del juego">
        <div v-for="fact in gameFacts" :key="fact.label" class="game-fact">
          <strong>{{ fact.value }}</strong>
          <span>{{ fact.label }}</span>
        </div>
      </div>

      <div class="game-steps">
        <article v-for="step in gameSteps" :key="step.number" class="game-step">
          <span class="game-step-number">{{ step.number }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </article>
      </div>

      <a class="dark-link rulebook-link" :href="rulebookUrl" target="_blank" rel="noreferrer">
        Consulta todas las reglas en el PDF
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <path d="M4 10h12m-5-5 5 5-5 5" />
        </svg>
      </a>
    </div>
  </section>
</template>
