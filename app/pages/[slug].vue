<script setup lang="ts">
import { findProject } from '~/data/projects'

const route = useRoute()
const project = computed(() => findProject(String(route.params.slug)))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado', fatal: true })
}

useHead({
  title: () => `Roberto Rotondo | ${project.value?.pageTitle}`,
  bodyAttrs: { class: 'single single-portfolio' },
})
</script>

<template>
  <div v-if="project" class="oi_sinle_portfolio_holder">
    <div class="oi_portfolio_page_holder">
      <div class="row row-fluid mb0">
        <div class="col-sm-12">
          <div class="bg_fff p80p40 text-center">
            <h1 class="oi_legend">
              {{ project.title }}
            </h1>
            <p>{{ project.category }}</p>
            <h6 v-if="project.site">
              <a :href="project.site.url" target="_blank" rel="noopener">{{ project.site.label }}</a>
            </h6>
            <p v-if="project.description">
              {{ project.description }}
            </p>
          </div>
        </div>
      </div>
      <div class="row row-fluid">
        <div class="col-sm-12">
          <img :src="project.image" class="img-responsive" :alt="project.title">
        </div>
      </div>
      <ProjectPager :slug="project.slug" />
      <div class="oi_port_nav">
        <NuxtLink :to="{ path: '/', state: { section: 'projetos' } }" class="all-projects">
          Ver todos os projetos
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.oi_legend {
  font-size: 32px;
  font-weight: 500;
  line-height: 1.25;
  text-wrap: balance;
}
@media (max-width: 767px) {
  .oi_legend {
    font-size: 26px;
  }
}

.all-projects {
  color: #000;
  font-family: var(--font-title);
  font-size: 13px;
  letter-spacing: 2px;
  text-transform: uppercase;
  text-decoration: none;
  transition: opacity 0.25s ease;
}
.all-projects:hover,
.all-projects:focus {
  color: #000;
  opacity: 0.6;
  text-decoration: none;
}
</style>
