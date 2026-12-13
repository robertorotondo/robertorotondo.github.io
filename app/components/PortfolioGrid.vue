<script setup lang="ts">
import { findProject, portfolioGrid } from '~/data/projects'

const blocks = portfolioGrid.map(block => ({
  ...block,
  items: block.items.map((item, index) =>
    'slug' in item
      ? { key: item.slug, col: item.col, sep: item.sep, project: findProject(item.slug)!, placeholder: undefined }
      : { key: `placeholder-${index}`, col: item.col, sep: undefined, project: undefined, placeholder: item.placeholder },
  ),
}))

const containers = ref<HTMLElement[]>([])
const instances: { destroy: () => void }[] = []

onMounted(async () => {
  const [{ default: Isotope }, { default: imagesLoaded }] = await Promise.all([
    import('isotope-layout'),
    import('imagesloaded'),
  ])

  for (const el of containers.value) {
    const iso = new Isotope(el, {
      itemSelector: '.oi_strange_portfolio_item',
      layoutMode: 'masonry',
    })
    imagesLoaded(el).on('progress', () => iso.layout())
    instances.push(iso)
  }
})

onBeforeUnmount(() => {
  instances.forEach(iso => iso.destroy())
  instances.length = 0
})
</script>

<template>
  <template v-for="(block, i) in blocks" :key="i">
    <div
      v-if="block.container"
      :id="block.id"
      ref="containers"
      class="row oi_port_container oi_wall"
    >
      <template v-for="item in block.items" :key="item.key">
        <PortfolioItem v-if="item.project" :project="item.project" :col="item.col" :sep="item.sep" />
        <div v-else class="oi_strange_portfolio_item oi_col" :class="`col-md-${item.col}`">
          <img class="img-responsive" :src="item.placeholder" alt="">
        </div>
      </template>
    </div>
    <div v-else class="oi_strange_portfolio_item oi_col col-md-12">
      <template v-for="item in block.items" :key="item.key">
        <PortfolioItem v-if="item.project" :project="item.project" :col="item.col" :sep="item.sep" />
        <div v-else class="oi_strange_portfolio_item oi_col" :class="`col-md-${item.col}`">
          <img class="img-responsive" :src="item.placeholder" alt="">
        </div>
      </template>
    </div>
  </template>
</template>
