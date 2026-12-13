<script setup lang="ts">
useHead({
  title: 'Roberto Rotondo | Desenvolvedor de Software - Websites, Sistemas Web e Apps',
  bodyAttrs: { class: 'home' },
})
</script>

<template>
  <div class="oi_r_t_wo_s">
    <div>
      <div id="sobre" class="row row-fluid full_row padding_row mb0 pt120pb120 bg_fff">
        <div class="col-sm-12">
          <h1 class="mt0">
            Sobre mim
          </h1>
          <!-- <h6>Transformando ideias em soluções digitais.</h6> -->
        </div>
        <div class="col-sm-6 text-justify about-col about-col--left">
          <p>Profissional de tecnologia com mais de 10 anos de experiência em projetos e soluções digitais que apoiaram e alavancaram negócios em diferentes segmentos de&nbsp;mercado.</p>
        </div>
        <div class="col-sm-6 text-justify about-col about-col--right">
          <p>Atuo no desenvolvimento de websites, portais, sistemas web, e-commerces e aplicativos. Meu objetivo é transformar ideias e necessidades em soluções digitais criativas, eficientes e sob medida, utilizando a tecnologia para simplificar processos, resolver problemas e impulsionar&nbsp;negócios.</p>
        </div>
      </div>

      <PortfolioGrid />

      <div class="row row-fluid">
        <div class="col-sm-12">
          <div id="contato" class="bg_fff p120p40 contact-section">
            <div class="contact-text">
              <h1 class="oi_legend contact-title">
                <strong>Bora criar algo juntos?</strong>
              </h1>
              <p class="contact-lead">
                Websites, sistemas e apps sob medida para fazer o seu negócio crescer.
              </p>
            </div>
            <ul class="contact-links">
              <li>
                <a href="mailto:roberto.srotondo@gmail.com">
                  <span class="contact-links__label"><i class="fa fa-envelope-o fa-fw" aria-hidden="true" /> E-mail</span>
                  <span class="contact-links__value">roberto.srotondo@gmail.com</span>
                  <span class="contact-links__arrow" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://wa.me/5551981030354?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site%20e%20gostaria%20que%20cri%C3%A1ssemos%20o%20meu%20projeto%20juntos." target="_blank" rel="noopener">
                  <span class="contact-links__label"><i class="fa fa-whatsapp fa-fw" aria-hidden="true" /> WhatsApp</span>
                  <span class="contact-links__value">(51) 98103-0354</span>
                  <span class="contact-links__arrow" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-col p {
  text-wrap: pretty;
}

@media (min-width: 768px) {
  #sobre .about-col--left {
    padding-right: 20px;
  }
  #sobre .about-col--right {
    padding-left: 20px;
  }
}

.contact-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 80px;
  padding: 100px 75px !important;
}

.contact-title {
  margin: 0;
  font-size: 34px;
}

.contact-lead {
  margin: 16px 0 0;
  font-size: 17px;
  line-height: 1.6;
  color: #777;
  text-wrap: pretty;
}

.contact-links {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid #e5e5e5;
}
.contact-links li {
  border-bottom: 1px solid #e5e5e5;
}
.contact-links a {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 24px 44px 24px 0;
  color: #000;
  text-decoration: none;
  transition: padding-left 0.3s ease;
}
.contact-links a:hover,
.contact-links a:focus {
  padding-left: 10px;
  color: #000;
  text-decoration: none;
}

.contact-links__label {
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #999;
}
.contact-links__label .fa {
  margin-right: 4px;
  font-size: 15px;
}

.contact-links__value {
  font-size: 20px;
  font-weight: 700;
  word-break: break-word;
}

.contact-links__arrow {
  position: absolute;
  right: 8px;
  top: 50%;
  width: 10px;
  height: 10px;
  border-top: 1px solid #bbb;
  border-right: 1px solid #bbb;
  transform: translateY(-50%) rotate(45deg);
  transition: transform 0.3s ease, border-color 0.3s ease;
}
.contact-links a:hover .contact-links__arrow,
.contact-links a:focus .contact-links__arrow {
  border-color: #000;
  transform: translate(4px, -50%) rotate(45deg);
}

@media (prefers-reduced-motion: reduce) {
  .contact-links a,
  .contact-links__arrow {
    transition: none;
  }
}

@media (max-width: 991px) {
  .contact-section {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 80px 40px !important;
  }
}

@media (max-width: 767px) {
  .contact-section {
    padding: 60px 15px !important;
  }
  .contact-title {
    font-size: min(28px, calc((100vw - 60px) / 12.5));
    line-height: 1.3;
  }
  .contact-lead {
    font-size: 15px;
  }
  .contact-links__value {
    font-size: 17px;
  }
}
</style>
