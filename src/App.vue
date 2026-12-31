<script setup>
import CommunitySection from './components/sections/CommunitySection.vue'
import DevelopmentSection from './components/sections/DevelopmentSection.vue'
import GameBasicsSection from './components/sections/GameBasicsSection.vue'
import HeroSection from './components/sections/HeroSection.vue'
import ProductsSection from './components/sections/ProductsSection.vue'
import ProjectSection from './components/sections/ProjectSection.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import SiteHeader from './components/layout/SiteHeader.vue'
</script>

<template>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>

  <div class="site-shell">
    <SiteHeader />
    <main id="contenido">
      <HeroSection />
      <ProjectSection />
      <DevelopmentSection />
      <GameBasicsSection />
      <ProductsSection />
      <CommunitySection />
    </main>
    <SiteFooter />
  </div>
</template>
