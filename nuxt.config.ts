import { projects } from './app/data/projects'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-br' },
      bodyAttrs: { id: 'top' },
      title: 'Roberto Rotondo | Desenvolvedor de Software - Websites, Sistemas Web e Apps',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 'http-equiv': 'X-UA-Compatible', content: 'IE=edge' },
        { property: 'fb:app_id', content: '427952064243489' },
        { property: 'og:locale', content: 'pt_BR' },
        { property: 'og:url', content: 'https://robertorotondo.github.io/' },
        { property: 'og:title', content: 'Roberto Rotondo' },
        { property: 'og:site_name', content: 'Roberto Rotondo' },
        { property: 'og:description', content: 'Desenvolvedor de Software | Websites, Sistemas Web e Apps' },
        { property: 'og:image', content: 'https://robertorotondo.github.io/img/og-image.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'stylesheet', href: '/css/font-awesome/css/font-awesome.min.css' },
        { rel: 'stylesheet', href: '/bootstrap/bootstrap.min.css' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Space+Grotesk:wght@400;500;700&display=swap' },
        { rel: 'stylesheet', href: '/css/main_style.css' },
        { rel: 'shortcut icon', href: '/img/favicon.ico' },
      ],
      script: [
        { src: 'https://www.googletagmanager.com/gtag/js?id=G-GNZSRF847Y', async: true },
        { innerHTML: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-GNZSRF847Y');" },
      ],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', ...projects.map(p => `/${p.slug}`)],
    },
  },
})
