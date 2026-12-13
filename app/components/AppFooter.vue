<script setup lang="ts">
const currentYear = ref(new Date().getFullYear())

onMounted(() => {
  currentYear.value = new Date().getFullYear()
})

const nav = [
  { hash: '#sobre', label: 'Sobre' },
  { hash: '#projetos', label: 'Projetos' },
  { hash: '#contato', label: 'Contato' },
]

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="row site-footer__main">
        <div class="col-sm-5">
          <NuxtLink to="/" class="site-footer__logo" aria-label="Início">
            <img src="/img/logo-footer.png" alt="Roberto Rotondo">
          </NuxtLink>
          <p class="site-footer__tagline">
            Transformando ideias em soluções digitais.
          </p>
          <p class="site-footer__services">
            WEBSITES | SISTEMAS WEB | APPS
          </p>
        </div>

        <div class="col-sm-3">
          <h6 class="site-footer__title">
            Explore
          </h6>
          <ul class="site-footer__nav">
            <li v-for="item in nav" :key="item.hash">
              <NuxtLink :to="`/${item.hash}`">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="col-sm-4">
          <h6 class="site-footer__title">
            Contato
          </h6>
          <ul class="site-footer__contact">
            <li>
              <i class="fa fa-envelope-o fa-fw" aria-hidden="true" />
              <a href="mailto:roberto.srotondo@gmail.com">roberto.srotondo@gmail.com</a>
            </li>
            <li>
              <i class="fa fa-whatsapp fa-fw" aria-hidden="true" />
              <a href="https://wa.me/5551981030354?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site%20e%20gostaria%20que%20cri%C3%A1ssemos%20o%20meu%20projeto%20juntos." target="_blank" rel="noopener">(51) 98103-0354</a>
            </li>
          </ul>
          <p class="site-footer__social-label">
            Redes sociais
          </p>
          <SocialIcons />
        </div>
      </div>

      <div class="site-footer__bottom">
        <span>
          © {{ currentYear }} Roberto Rotondo. Todos os direitos reservados.
        </span>
        <a class="site-footer__top" href="#top" @click.prevent="scrollToTop">
          Voltar ao topo
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  padding: 90px 0 30px;
  color: #9a9a9a;
  background: #000;
  font-size: 16px;
  overflow: hidden;
}

.site-footer a {
  color: #d9d9d9;
  text-decoration: none;
  transition: color 0.25s ease;
}
.site-footer a:hover,
.site-footer a:focus {
  color: #fff;
}

.site-footer__main > div {
  margin-bottom: 50px;
}

.site-footer__logo img {
  height: 46px;
  width: auto;
  filter: invert(1);
  opacity: 0.95;
}

.site-footer__tagline {
  margin: 22px 0 0;
  color: #d9d9d9;
  font-size: 16px;
  line-height: 1.5;
}

.site-footer__services {
  margin: 8px 0 0;
  font-size: 12px;
  letter-spacing: 3px;
  color: #777;
}

.site-footer__title {
  margin: 8px 0 20px;
  color: #fff;
  font-family: Roboto, sans-serif;
  font-weight: 100;
  font-size: 17px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.site-footer__nav {
  list-style: none;
  margin: 0;
  padding: 0;
}
.site-footer__nav li + li {
  margin-top: 10px;
}

.site-footer__nav a,
.site-footer__contact a {
  background: linear-gradient(currentColor, currentColor) no-repeat 0 100% / 0 1px;
  transition: background-size 0.3s ease, color 0.25s ease;
  padding-bottom: 2px;
}
.site-footer__nav a:hover,
.site-footer__contact a:hover {
  background-size: 100% 1px;
}

.site-footer__contact {
  list-style: none;
  margin: 0;
  padding: 0;
}
.site-footer__contact li {
  display: flex;
  align-items: center;
  gap: 10px;
}
.site-footer__contact li + li {
  margin-top: 10px;
}
.site-footer__contact .fa {
  color: #fff;
  font-size: 17px;
}
.site-footer__contact .fa-whatsapp {
  font-size: 20px;
}

.site-footer__social-label {
  margin: 28px 0 0;
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #777;
}

.site-footer :deep(.oi_soc_icons) {
  margin: 12px 0 0;
}
.site-footer :deep(.oi_soc_icons a) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border-radius: 0;
  font-size: 21px;
  color: #d9d9d9;
  background: #000;
  border: 1px solid rgba(255, 255, 255, 0.25);
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.site-footer :deep(.oi_soc_icons a + a) {
  margin-left: 8px;
}
.site-footer :deep(.oi_soc_icons a:hover),
.site-footer :deep(.oi_soc_icons a:focus-visible) {
  color: #000;
  background: #fff;
  border-color: #fff;
  transform: translateY(-3px);
}

@media (prefers-reduced-motion: reduce) {
  .site-footer :deep(.oi_soc_icons a) {
    transition: none;
  }
  .site-footer :deep(.oi_soc_icons a:hover),
  .site-footer :deep(.oi_soc_icons a:focus-visible) {
    transform: none;
  }
}

.site-footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 25px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 15px;
}

.site-footer__top {
  flex-shrink: 0;
  letter-spacing: 2px;
  text-transform: uppercase;
}

@media (max-width: 767px) {
  .site-footer {
    padding-top: 60px;
    text-align: left;
  }
  .site-footer__bottom {
    flex-direction: column-reverse;
    align-items: flex-start;
  }
}
</style>
