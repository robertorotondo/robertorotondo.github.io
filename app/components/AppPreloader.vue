<script setup lang="ts">
const visible = ref(true)
onMounted(() => {
  visible.value = false
})
</script>

<template>
  <Transition name="preloader">
    <div v-if="visible" id="preloader">
      <div id="status" />
    </div>
  </Transition>
</template>

<style scoped>
.preloader-leave-active {
  transition: opacity 0.6s ease;
}
.preloader-leave-to {
  opacity: 0;
}
</style>
