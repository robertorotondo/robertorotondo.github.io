<script setup lang="ts">
const links = [
  { href: 'https://www.instagram.com/betorotondo/', title: 'Instagram', icon: 'fa-instagram' },
  { href: 'https://br.linkedin.com/in/robertosrotondo', title: 'LinkedIn', icon: 'fa-linkedin' },
]
</script>

<template>
  <div class="oi_soc_icons">
    <a v-for="link in links" :key="link.href" :href="link.href" :title="link.title" :aria-label="link.title" target="_blank" rel="noopener">
      <i class="fa fa-fw" :class="link.icon" />
    </a>
  </div>
</template>

<style scoped>
.oi_soc_icons a + a {
  margin-left: 5px;
}
</style>
