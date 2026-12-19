<script setup lang="ts">
import { findNeighbors } from '~/data/projects'

const props = defineProps<{ slug: string }>()

const links = computed(() => {
  const neighbors = findNeighbors(props.slug)
  if (!neighbors) return []
  return [
    { dir: 'prev', label: 'Anterior', project: neighbors.prev },
    { dir: 'next', label: 'Próximo', project: neighbors.next },
  ]
})
</script>

<template>
  <nav v-if="links.length" class="project-pager" aria-label="Outros projetos">
    <NuxtLink
      v-for="{ dir, label, project } in links"
      :key="dir"
      :to="`/${project.slug}`"
      class="project-pager__link"
      :class="`project-pager__link--${dir}`"
      :rel="dir"
    >
      <span class="project-pager__thumb">
        <img :src="project.thumbMobile ?? project.thumb" alt="" loading="lazy">
      </span>
      <span class="project-pager__text">
        <span class="project-pager__label">{{ label }}</span>
        <span class="project-pager__title">{{ project.cardTitle }}</span>
      </span>
    </NuxtLink>
  </nav>
</template>

<style scoped>
.project-pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-top: 30px;
}

.project-pager__link {
  display: flex;
  align-items: center;
  gap: 28px;
  min-width: 0;
  color: #222;
  background: #fff;
  text-decoration: none;
}
.project-pager__link:hover,
.project-pager__link:focus {
  color: #222;
  text-decoration: none;
}
.project-pager__link:focus-visible {
  outline: 2px solid #222 !important;
  outline-offset: 3px;
}
.project-pager__link--next {
  flex-direction: row-reverse;
  text-align: right;
}

.project-pager__thumb {
  flex: 0 0 180px;
  overflow: hidden;
  aspect-ratio: 1 / 1;
}
.project-pager__thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.project-pager__link:hover .project-pager__thumb img,
.project-pager__link:focus-visible .project-pager__thumb img {
  transform: scale(1.06);
}

.project-pager__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.project-pager__link--prev .project-pager__text {
  padding-right: 24px;
}
.project-pager__link--next .project-pager__text {
  padding-left: 24px;
}

.project-pager__label {
  color: #767676;
  font-size: 14px;
}
.project-pager__link--prev .project-pager__label::before {
  content: '← ';
}
.project-pager__link--next .project-pager__label::after {
  content: ' →';
}

.project-pager__title {
  font-family: var(--font-title);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.3;
  text-wrap: balance;
  overflow-wrap: break-word;
}

@media (max-width: 991px) {
  .project-pager__link {
    gap: 20px;
  }
  .project-pager__thumb {
    flex-basis: 120px;
  }
  .project-pager__title {
    font-size: 18px;
  }
}

@media (max-width: 767px) {
  .project-pager {
    gap: 15px;
    margin-top: 15px;
  }
  .project-pager__link {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }
  .project-pager__thumb {
    flex: none;
  }
  .project-pager__link .project-pager__text {
    gap: 4px;
    padding: 14px 14px 18px;
  }
  .project-pager__title {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-pager__thumb img {
    transition: none;
  }
  .project-pager__link:hover .project-pager__thumb img,
  .project-pager__link:focus-visible .project-pager__thumb img {
    transform: none;
  }
}
</style>
