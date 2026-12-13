<script setup lang="ts">
const GAP_ABOVE_LINE = 16
const bottom = ref<number | null>(null)

let frame = 0

function update() {
  frame = 0
  const line = document.querySelector('.site-footer__bottom')
  if (!line) return
  const base = window.innerWidth <= 767 ? 16 : 24
  const lineFromBottom = window.innerHeight - line.getBoundingClientRect().top
  const needed = lineFromBottom + GAP_ABOVE_LINE
  bottom.value = needed > base ? needed : null
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

const route = useRoute()

onMounted(() => {
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  update()
})
watch(() => route.path, () => nextTick(update))
onBeforeUnmount(() => {
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <a
    class="whatsapp-float"
    :style="bottom !== null ? { bottom: `${bottom}px` } : undefined"
    href="https://wa.me/5551981030354?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site%20e%20gostaria%20que%20cri%C3%A1ssemos%20o%20meu%20projeto%20juntos."
    target="_blank"
    rel="noopener"
    title="Fale comigo no WhatsApp"
    aria-label="Fale comigo no WhatsApp"
  >
    <i class="fa fa-whatsapp" aria-hidden="true" />
  </a>
</template>

<style scoped>
.whatsapp-float {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 10000;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #25d366;
  color: #fff;
  font-size: 30px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
  text-decoration: none;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.whatsapp-float::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #25d366;
  z-index: -1;
  animation: whatsapp-pulse 2.4s ease-out infinite;
}

.whatsapp-float:hover,
.whatsapp-float:focus {
  color: #fff;
  text-decoration: none;
  transform: scale(1.08);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.3);
}

@keyframes whatsapp-pulse {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  100% {
    transform: scale(1.6);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .whatsapp-float::before {
    animation: none;
  }
}

@media (max-width: 767px) {
  .whatsapp-float {
    right: 16px;
    bottom: 16px;
    width: 52px;
    height: 52px;
    font-size: 27px;
  }
}
</style>
