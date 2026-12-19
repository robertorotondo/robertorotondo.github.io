export interface Project {
  slug: string
  cardTitle: string
  title: string
  pageTitle: string
  category: string
  thumb: string
  thumbMobile?: string
  cover: string
  coverPosition?: string
  image: string
  site?: { url: string, label: string }
  description?: string
}

const img = (file: string) => `/img/projetos/${file}`

export const projects: Project[] = [
  {
    slug: 'st-forte-elevadores',
    cardTitle: 'S.T. Forte Elevadores',
    title: 'S.T. Forte Elevadores',
    pageTitle: 'S.T. Forte Elevadores',
    category: 'Website',
    thumb: img('st-forte-01.webp'),
    cover: img('st-forte-02.webp'),
    coverPosition: 'center 70%',
    image: img('st-forte-03.webp'),
    site: { url: 'https://stforte.com.br/', label: 'www.stforte.com.br' },
  },
  {
    slug: 'whitemaxx-white-cleaner',
    cardTitle: 'WhiteMaxx | White Cleaner',
    title: 'WhiteMaxx | White Cleaner',
    pageTitle: 'WhiteMaxx | White Cleaner',
    category: 'Website',
    thumb: img('whitemaxx-01.webp'),
    cover: img('whitemaxx-02.webp'),
    coverPosition: 'center 70%',
    image: img('whitemaxx-03.webp'),
    site: { url: 'https://wmaxx.com.br/', label: 'www.wmaxx.com.br' },
  },
  {
    slug: 'escola-baby-kids',
    cardTitle: 'Escola Baby&Kids',
    title: 'Escola Baby&Kids',
    pageTitle: 'Escola Baby&Kids',
    category: 'Website',
    thumb: img('escola-baby-kids-01.webp'),
    cover: img('escola-baby-kids-02.webp'),
    coverPosition: 'center 70%',
    image: img('escola-baby-kids-03.webp'),
    site: { url: 'https://escolababyekids.com.br/', label: 'www.escolababyekids.com.br' },
  },
  {
    slug: 'bolha-azul-center',
    cardTitle: 'Bolha Azul Center',
    title: 'Bolha Azul Center',
    pageTitle: 'Bolha Azul Center',
    category: 'Website',
    thumb: img('bolha-azul-center-01.webp'),
    cover: img('bolha-azul-center-02.webp'),
    coverPosition: 'center 70%',
    image: img('bolha-azul-center-03.webp'),
    site: { url: 'https://bolhaazulcenter.com.br/', label: 'www.bolhaazulcenter.com.br' },
  },
  {
    slug: 'go-ahead-school',
    cardTitle: 'Go Ahead School',
    title: 'Go Ahead School',
    pageTitle: 'Go Ahead School',
    category: 'Website',
    thumb: img('go-ahead-school-01.webp'),
    thumbMobile: img('go-ahead-school-01-mobile.webp'),
    cover: img('go-ahead-school-02.webp'),
    coverPosition: 'center 70%',
    image: img('go-ahead-school-03.webp'),
    site: { url: 'https://goaheadschool.com.br/', label: 'www.goaheadschool.com.br' },
  },
  {
    slug: 'romulo-deu-cria',
    cardTitle: 'Rômulo Deu Cria',
    title: 'Rômulo Deu Cria',
    pageTitle: 'Rômulo Deu Cria',
    category: 'Website',
    thumb: img('romulo-deu-cria-01.webp'),
    cover: img('romulo-deu-cria-02.webp'),
    coverPosition: 'center 70%',
    image: img('romulo-deu-cria-03.webp'),
    site: { url: 'https://romulodeucria.com.br/', label: 'www.romulodeucria.com.br' },
  },
  {
    slug: 'link-grades',
    cardTitle: 'Link Grades',
    title: 'Link Grades',
    pageTitle: 'Link Grades',
    category: 'Website',
    thumb: img('link-grades-01.jpg'),
    cover: img('link-grades-02.jpg'),
    image: img('link-grades-03.jpg'),
    site: { url: 'https://linkgrades.com.br/', label: 'www.linkgrades.com.br' },
  },
  {
    slug: 'criadeck',
    cardTitle: 'Criadeck',
    title: 'Criadeck',
    pageTitle: 'Criadeck',
    category: 'Website',
    thumb: img('criadeck-01.webp'),
    cover: img('criadeck-02.webp'),
    image: img('criadeck-03.webp'),
    site: { url: 'https://criadeck.com.br/', label: 'www.criadeck.com.br' },
  },
  {
    slug: 'maos-de-luz-terapias',
    cardTitle: 'Mãos de Luz Terapias',
    title: 'Mãos de Luz Terapias',
    pageTitle: 'Mãos de Luz Terapias',
    category: 'Website',
    thumb: img('maos-de-luz-terapias-01.webp'),
    cover: img('maos-de-luz-terapias-02.webp'),
    coverPosition: 'center 70%',
    image: img('maos-de-luz-terapias-03.webp'),
    site: { url: 'https://www.maosdeluzterapias.com.br/', label: 'www.maosdeluzterapias.com.br' },
  },
]

export const findProject = (slug: string) => projects.find(p => p.slug === slug)

export interface GridBlock {
  container: boolean
  id?: string
  items: GridItem[]
}

export type GridItem =
  | { slug: string, col: number, sep?: 'fff' | '000' }
  | { placeholder: string, col: number }

export const portfolioGrid: GridBlock[] = [
  {
    container: true,
    id: 'projetos',
    items: [
      { slug: 'criadeck', col: 6 },
      { slug: 'link-grades', col: 6 },
      { slug: 'bolha-azul-center', col: 6 },
      { slug: 'maos-de-luz-terapias', col: 6 },
    ],
  },
  {
    container: true,
    items: [{ slug: 'go-ahead-school', col: 12 }],
  },
  {
    container: true,
    items: [
      { slug: 'escola-baby-kids', col: 6 },
      { slug: 'romulo-deu-cria', col: 6 },
      { slug: 'whitemaxx-white-cleaner', col: 6 },
      { slug: 'st-forte-elevadores', col: 6 },
    ],
  },
]

/** Projeto anterior e próximo na mesma ordem da grade da home (do último volta ao primeiro). */
export function findNeighbors(slug: string) {
  const order = portfolioGrid
    .flatMap(block => block.items)
    .flatMap(item => ('slug' in item ? findProject(item.slug) ?? [] : []))
  const index = order.findIndex(p => p.slug === slug)
  if (index < 0 || order.length < 2) return undefined
  return {
    prev: order[(index - 1 + order.length) % order.length]!,
    next: order[(index + 1) % order.length]!,
  }
}
