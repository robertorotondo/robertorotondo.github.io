<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { findProject } from '~/data/projects'

const route = useRoute()

const isHome = computed(() => route.path === '/')
const project = computed(() =>
  isHome.value ? undefined : findProject(String(route.params.slug ?? '')),
)

const menu = [
  { id: 'top', label: 'Home' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
]

const logoHolder = ref<HTMLElement | null>(null)
const headBg = ref<HTMLElement | null>(null)
const legend = ref<HTMLElement | null>(null)

const menuOpen = ref(false)
const current = ref('top')
const fixed = ref(false)
const headStyle = ref<CSSProperties>({})
const bgScrollStyle = ref<CSSProperties>({})
const legendStyle = ref<CSSProperties>({})
const logoStyle = ref<CSSProperties>({})

const PAGE_HEADER_RATIO = 0.65
const PAGE_HEADER_MOBILE = 400
const PARALLAX = 0.4
const HERO_BG_SPEED = 0.5
const HERO_LEGEND_SPEED = 0.3
const HERO_LEGEND_FADE = 0.55

const coverPos = computed(() => {
  const [x = '70%', y = '0%'] = (project.value?.coverPosition ?? '70% 0%').split(' ')
  return { x, y }
})

const bgStyle = computed<CSSProperties>(() => ({
  ...(project.value ? { background: `url('${project.value.cover}') ${coverPos.value.x} ${coverPos.value.y}` } : {}),
  ...bgScrollStyle.value,
}))

let cleanup: (() => void) | undefined

function offsetTop(id: string) {
  if (id === 'top') return 0
  const el = document.getElementById(id)
  return el ? el.getBoundingClientRect().top + window.scrollY : Number.POSITIVE_INFINITY
}

function updateCurrent() {
  const threshold = Math.round(window.innerHeight * 0.5)
  let found = 'top'
  for (const { id } of menu) {
    if (offsetTop(id) - threshold < window.scrollY) found = id
  }
  current.value = found
}

function scrollToSection(id: string) {
  menuOpen.value = false
  window.scrollTo({ top: offsetTop(id), behavior: 'smooth' })
}

async function setup() {
  cleanup?.()
  fixed.value = false
  bgScrollStyle.value = {}
  legendStyle.value = {}
  logoStyle.value = {}
  menuOpen.value = false
  await nextTick()

  const wh = window.innerHeight
  const home = isHome.value
  const desktop = document.body.clientWidth > 1200
  const mt = logoHolder.value ? Number.parseFloat(getComputedStyle(logoHolder.value).marginTop) || 0 : 0

  headBg.value?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1000 })

  const mobile = window.matchMedia('(max-width: 767px)').matches
  let headH = wh
  if (!home && mobile) headH = PAGE_HEADER_MOBILE
  else if (!home && desktop) headH = wh * PAGE_HEADER_RATIO
  headStyle.value = { height: `${headH}px` }

  const heroParallax = home && desktop
  const legendTop = heroParallax && legend.value ? legend.value.offsetTop : 0

  const apply = () => {
    frame = 0
    if (home) updateCurrent()
    if (!desktop) return

    const st = window.scrollY
    fixed.value = st >= mt - 40

    if (heroParallax) {
      const visible = st < headH
      bgScrollStyle.value = {
        backgroundAttachment: 'scroll',
        opacity: Math.max(0, 1 - st / (wh - 200)),
        transform: `translate3d(0, ${visible ? (st * HERO_BG_SPEED).toFixed(1) : 0}px, 0)`,
        willChange: 'transform, opacity',
      }
      legendStyle.value = {
        top: `${legendTop}px`,
        marginTop: 0,
        opacity: Math.max(0, 1 - st / (wh * HERO_LEGEND_FADE)),
        transform: `translate3d(0, ${visible ? (st * HERO_LEGEND_SPEED).toFixed(1) : 0}px, 0)`,
        willChange: 'transform, opacity',
      }
    }
    else {
      bgScrollStyle.value = {
        opacity: Math.max(0, 1 - st / headH),
        backgroundPosition: `${coverPos.value.x} calc(${coverPos.value.y} + ${Math.round(st * PARALLAX)}px)`,
      }
      legendStyle.value = fixed.value
        ? { opacity: 1 - st / 200, marginTop: `${280 - Math.trunc(st / 3)}px` }
        : { opacity: 1 - st / (wh - 600), marginTop: '150px' }
    }

    const solidFrom = home ? wh - 100 : headH - 100
    logoStyle.value = fixed.value && st >= solidFrom ? { background: '#f4f4f4' } : {}
  }

  let frame = 0
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(apply)
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  if (heroParallax) apply()
  else if (home) updateCurrent()
  cleanup = () => {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(frame)
  }
}

onMounted(setup)
watch(() => route.path, () => nextTick(setup))
onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div class="oi_head_holder" :class="{ 'oi_head_holder--hero': isHome }" :style="headStyle">
    <div class="container">
      <div ref="logoHolder" class="oi_logo_holder" :class="{ oi_fixed: fixed }" :style="logoStyle">
        <div class="oi_container">
          <NuxtLink to="/" class="oi_logo">
            <img src="/img/logo-white.png" alt="">
          </NuxtLink>
          <button
            type="button"
            class="visible-xs oi_xs_menu burger"
            :class="{ 'is-open': menuOpen }"
            :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
            :aria-expanded="menuOpen"
            aria-controls="menu-header"
            @click="menuOpen = !menuOpen"
          >
            <span class="burger__line" />
            <span class="burger__line" />
            <span class="burger__line" />
          </button>
          <div class="menu-header-container">
            <nav>
              <ul id="menu-header" class="oi_header_menu_fixed" :class="{ oi_v_menu: menuOpen }">
                <li v-for="(item, i) in menu" :key="item.id" :class="{ current: isHome && current === item.id }" :style="{ '--i': i }">
                  <a v-if="isHome" :href="`#${item.id}`" @click.prevent="scrollToSection(item.id)">{{ item.label }}</a>
                  <NuxtLink v-else :to="item.id === 'top' ? '/' : `/#${item.id}`">
                    {{ item.label }}
                  </NuxtLink>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
      <div class="clearfix" />
      <div v-if="isHome" ref="legend" class="oi_legend_holder" :style="legendStyle">
        <h1 class="oi_legend">
          &lt;olá/&gt;, <br>meu nome é <br> <strong>Roberto Rotondo</strong>
        </h1>
        <h4 class="oi_sub_legend">
          Ajudo a transformar ideias em soluções digitais.
        </h4>
      </div>
      <div v-else class="oi_legend_holder oi_page_legend" :style="legendStyle" />
    </div>
    <a v-if="isHome" class="hero-scroll" href="#sobre" aria-label="Ir para Sobre mim" @click.prevent="scrollToSection('sobre')">
      <i class="fa fa-angle-down" aria-hidden="true" />
    </a>
    <div ref="headBg" class="oi_head_bg" :style="bgStyle" />
  </div>
</template>

<style scoped>
.oi_legend_holder .oi_sub_legend {
  font-family: var(--font-text);
  font-size: 19px;
}

@media (max-width: 767px) {
  .oi_legend_holder .oi_legend {
    margin: 0;
    font-size: min(36px, calc((100vw - 70px) / 9.5));
    line-height: 1.3;
  }
  .oi_legend_holder .oi_sub_legend {
    margin-top: 14px;
    font-size: 16px;
    line-height: 1.4;
    text-wrap: balance;
  }
}

.burger {
  position: relative;
  height: 48px;
  border: 0;
  outline-offset: 2px;
}
.burger__line {
  position: absolute;
  left: 50%;
  width: 26px;
  height: 3px;
  margin-top: -0.5px;
  margin-left: -13px;
  background: #000;
  transition: top 0.2s ease 0.2s, transform 0.2s ease 0s, opacity 0.2s ease 0.1s;
}
.burger__line:nth-child(1) {
  top: 15px;
}
.burger__line:nth-child(2) {
  top: 23px;
}
.burger__line:nth-child(3) {
  top: 31px;
}
.burger.is-open .burger__line {
  transition: top 0.2s ease 0s, transform 0.2s ease 0.2s, opacity 0.1s ease 0.1s;
}
.burger.is-open .burger__line:nth-child(1) {
  top: 23px;
  transform: rotate(45deg);
}
.burger.is-open .burger__line:nth-child(2) {
  opacity: 0;
}
.burger.is-open .burger__line:nth-child(3) {
  top: 23px;
  transform: rotate(-45deg);
}

@media (max-width: 767px) {
  .oi_header_menu_fixed {
    display: block;
    position: absolute;
    top: 110px;
    left: 15px;
    right: 15px;
    z-index: 999;
    margin: 0;
    padding: 0;
    background: #f9f9f9;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-12px);
    transition: opacity 0.3s ease, transform 0.3s ease, visibility 0s linear 0.3s;
  }
  .oi_header_menu_fixed.oi_v_menu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  .oi_header_menu_fixed > li {
    opacity: 0;
    transform: translateY(-8px);
    transition: opacity 0.25s ease, transform 0.25s ease;
  }
  .oi_header_menu_fixed.oi_v_menu > li {
    opacity: 1;
    transform: translateY(0);
    transition-delay: calc(0.1s + var(--i) * 0.06s);
  }
}

.hero-scroll {
  display: none;
}

@media (max-width: 767px) {
  .hero-scroll {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    left: 50%;
    bottom: 30px;
    z-index: 1;
    width: 44px;
    height: 44px;
    margin-left: -22px;
    border: 1px solid currentColor;
    color: #222;
    font-size: 26px;
    text-decoration: none;
    animation: hero-scroll-bounce 2s ease-in-out infinite;
  }
  .hero-scroll:hover,
  .hero-scroll:focus {
    color: #222;
    text-decoration: none;
  }
}

@keyframes hero-scroll-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(8px);
  }
}

@media (min-width: 1201px) {
  .oi_head_holder--hero {
    overflow: hidden;
  }
}

.oi_header_menu_fixed > li > a {
  position: relative;
}
.oi_header_menu_fixed > li > a::after {
  content: '';
  position: absolute;
  left: 20px;
  right: 20px;
  bottom: 2px;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}
.oi_header_menu_fixed > li > a:hover,
.oi_header_menu_fixed > li > a:focus {
  background: transparent;
  text-decoration: none;
}
.oi_header_menu_fixed > li > a:hover::after,
.oi_header_menu_fixed > li > a:focus::after {
  transform: scaleX(1);
}

@media (prefers-reduced-motion: reduce) {
  .burger__line,
  .burger.is-open .burger__line,
  .oi_header_menu_fixed,
  .oi_header_menu_fixed > li {
    transition: none !important;
  }
  .hero-scroll {
    animation: none;
  }
  .oi_header_menu_fixed > li > a::after {
    transition: none;
  }
}
</style>
