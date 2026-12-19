import type { Strings } from '../i18n/en'

export type NavKey = keyof Strings['nav']

// Header menu, in the order the design paper lists it.
export const mainNav: { key: NavKey; to: string }[] = [
  { key: 'home', to: '/' },
  { key: 'about', to: '/about' },
  { key: 'leadership', to: '/leadership' },
  { key: 'products', to: '/products' },
  { key: 'branches', to: '/branches' },
  { key: 'membership', to: '/membership' },
  { key: 'news', to: '/news' },
  { key: 'contact', to: '/contact' },
]

export const footerNav: { heading: 'about' | 'services'; links: { key: NavKey; to: string }[] }[] = [
  {
    heading: 'about',
    links: [
      { key: 'about', to: '/about' },
      { key: 'leadership', to: '/leadership' },
      { key: 'stories', to: '/stories' },
      { key: 'partners', to: '/partners' },
      { key: 'news', to: '/news' },
    ],
  },
  {
    heading: 'services',
    links: [
      { key: 'products', to: '/products' },
      { key: 'membership', to: '/membership' },
      { key: 'diaspora', to: '/diaspora' },
      { key: 'property', to: '/property' },
      { key: 'contact', to: '/contact' },
    ],
  },
]
