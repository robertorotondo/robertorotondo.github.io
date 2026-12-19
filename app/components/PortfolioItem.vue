<script setup lang="ts">
import type { Project } from '~/data/projects'

withDefaults(defineProps<{
  project: Project
  col: number
  sep?: 'fff' | '000'
}>(), { sep: '000' })
</script>

<template>
  <div class="oi_strange_portfolio_item oi_col" :class="`col-md-${col}`">
    <div class="oi_vc_potrfolio">
      <NuxtLink :to="`/${project.slug}`">
        <picture>
          <source v-if="project.thumbMobile" media="(max-width: 767px)" :srcset="project.thumbMobile">
          <img class="img-responsive thumb" :class="{ 'thumb--wide': col === 12, 'thumb--square-mobile': project.thumbMobile }" :src="project.thumb" :alt="project.cardTitle">
        </picture>
        <div class="oi_vc_port_mask bg_fff">
          <div class="text-center">
            <h3 class="oi_sub_legend text_000">{{ project.cardTitle }}</h3>
            <div class="oi_vc_port_cat text_000">
              {{ project.category }}
            </div>
            <div class="oi_vc_sep" :class="`bg_${sep}`" />
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.thumb {
  width: 100%;
  aspect-ratio: 1 / 1;
}
.thumb--wide {
  aspect-ratio: 2 / 1;
}
@media (max-width: 767px) {
  .thumb--square-mobile {
    aspect-ratio: 1 / 1;
  }
}
</style>
