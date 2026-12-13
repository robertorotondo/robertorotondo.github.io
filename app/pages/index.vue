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
          <div id="contato" class="bg_fff p120p40 text-center contact-section">
            <h1 class="oi_legend contact-title">
              <strong>Bora criar algo juntos?</strong>
            </h1>
            <p class="contact-lead">
              Websites, sistemas e apps sob medida para fazer o seu negócio crescer.
            </p>
            <div class="contact-cards">
              <a class="contact-card" href="mailto:roberto.srotondo@gmail.com">
                <span class="contact-card__icon"><i class="fa fa-envelope-o" aria-hidden="true" /></span>
                <span class="contact-card__label">E-mail</span>
                <span class="contact-card__value">roberto.srotondo@gmail.com</span>
              </a>
              <a class="contact-card" href="https://wa.me/5551981030354?text=Ol%C3%A1!%20Vim%20pelo%20seu%20site%20e%20gostaria%20que%20cri%C3%A1ssemos%20o%20meu%20projeto%20juntos." target="_blank" rel="noopener">
                <span class="contact-card__icon"><i class="fa fa-whatsapp" aria-hidden="true" /></span>
                <span class="contact-card__label">WhatsApp</span>
                <span class="contact-card__value">(51) 98103.0354</span>
              </a>
            </div>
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
  padding-top: 80px !important;
  padding-bottom: 80px !important;
}

.contact-title {
  font-size: 34px;
}

.contact-lead {
  max-width: 680px;
  margin: 16px auto 0;
  font-size: 17px;
  line-height: 1.6;
  color: #777;
}

.contact-cards {
  display: flex;
  justify-content: center;
  gap: 18px;
  max-width: 600px;
  margin: 36px auto 10px;
}

.contact-card {
  position: relative;
  overflow: hidden;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 115px;
  padding: 20px 16px;
  border: 1px solid #f0f0f0;
  color: #000;
  text-decoration: none;
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.contact-card:hover,
.contact-card:focus {
  background: #000;
  border-color: #000;
  color: #fff;
  text-decoration: none;
  transform: translateY(-3px);
}

.contact-card__icon {
  position: absolute;
  left: -12px;
  top: 50%;
  z-index: 0;
  transform: translateY(-50%);
  font-size: 90px;
  line-height: 1;
  color: #f4f4f4;
  pointer-events: none;
  transition: color 0.25s ease, transform 0.4s ease;
}
.contact-card:hover .contact-card__icon,
.contact-card:focus .contact-card__icon {
  color: rgba(255, 255, 255, 0.12);
  transform: translateY(-50%) translateX(6px);
}

.contact-card__label,
.contact-card__value {
  position: relative;
  z-index: 1;
}

.contact-card__label {
  font-size: 14px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #999;
}

.contact-card__value {
  font-size: 17px;
  font-weight: 700;
  word-break: break-word;
}

@media (prefers-reduced-motion: reduce) {
  .contact-card,
  .contact-card__icon {
    transition: none;
  }
  .contact-card:hover,
  .contact-card:focus {
    transform: none;
  }
  .contact-card:hover .contact-card__icon,
  .contact-card:focus .contact-card__icon {
    transform: translateY(-50%);
  }
}

@media (max-width: 991px) {
  .contact-cards {
    flex-direction: column;
    max-width: 420px;
  }
  .contact-card {
    min-height: 120px;
  }
}

@media (max-width: 767px) {
  .contact-section {
    padding-left: 15px !important;
    padding-right: 15px !important;
  }
  .contact-title {
    font-size: min(28px, calc((100vw - 60px) / 12.5));
    line-height: 1.3;
  }
  .contact-lead {
    font-size: 15px;
  }
  .contact-cards {
    margin-top: 28px;
  }
  .contact-card {
    min-height: 105px;
    padding: 18px 16px;
  }
  .contact-card__icon {
    font-size: 70px;
  }
  .contact-card__value {
    font-size: 16px;
  }
}
</style>
