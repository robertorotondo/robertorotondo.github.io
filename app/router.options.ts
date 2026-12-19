import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    const nuxtApp = useNuxtApp()
    const router = useRouter()
    const isFirstLoad = from.matched.length === 0

    // Abre a página já em uma seção sem expor o hash na URL:
    // <NuxtLink :to="{ path: '/', state: { section: 'projetos' } }">
    const section = isFirstLoad ? undefined : window.history.state?.section
    const hash = to.hash || (section ? `#${section}` : '')
    const position = savedPosition ?? (hash ? { el: hash } : { left: 0, top: 0 })

    if (isFirstLoad) return savedPosition || hash ? position : false
    if (to.path === from.path) return to.hash || from.hash ? position : false

    return new Promise((resolve) => {
      nuxtApp.hooks.hookOnce('page:loading:end', () => {
        requestAnimationFrame(() => {
          resolve(router.currentRoute.value.fullPath === to.fullPath ? position : false)
        })
      })
    })
  },
}
