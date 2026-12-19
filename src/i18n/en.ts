// English UI strings. Facts (names, figures, phones) never live here: they come from src/data.
export const en = {
  skipToContent: 'Skip to main content',
  language: 'Language',
  switchTo: 'Badilisha lugha kuwa Kiswahili',
  menu: 'Menu',
  closeMenu: 'Close menu',
  mainNav: 'Main',
  footerNav: 'Footer',
  quickActions: 'Quick actions',

  nav: {
    home: 'Home',
    about: 'About',
    leadership: 'Leadership',
    products: 'Products',
    branches: 'Branches',
    membership: 'Membership',
    news: 'News',
    contact: 'Contact',
    stories: 'Member stories',
    partners: 'Partners',
    diaspora: 'Diaspora',
    property: 'Property',
  },
  becomeMember: 'Become a member',

  util: {
    call: 'Call us',
    paybill: 'Paybill',
    hours: 'Hours',
    weekdays: 'Mon–Fri',
    saturday: 'Sat',
    sunday: 'Sun',
    closed: 'closed',
  },

  actions: {
    call: 'Call',
    copyPaybill: 'Copy Paybill',
    copied: 'Copied',
    copiedAnnounce: 'Paybill number copied',
    copyFailed: 'Paybill',
    nearest: 'Nearest branch',
    ask: 'Ask Taifa',
  },

  footer: {
    about: 'About Taifa',
    services: 'Services',
    visit: 'Visit us',
    touch: 'Stay in touch',
    headOffice: 'Head office',
    allBranches: 'All branches',
    ussd: 'Dial',
    concept:
      'Concept website, not the official Taifa Sacco site. Figures come from published sources; confirm details at your branch.',
  },

  pages: {
    home: { title: 'Your Sacco', accent: 'for all seasons' },
    about: { title: 'About Taifa Sacco' },
    leadership: { title: 'Leadership and governance' },
    products: { title: 'Savings, loans and insurance' },
    branches: { title: 'Find a branch' },
    membership: { title: 'Become a member' },
    news: { title: 'News' },
    contact: { title: 'Contact us' },
    stories: { title: 'Member stories' },
    partners: { title: 'Our partners' },
    diaspora: { title: 'Saving from abroad' },
    property: { title: 'Land and homes' },
    notFound: { title: 'Page not found', body: 'That page does not exist. Try one of these instead:' },
    comingSoon: 'Content for this page is on its way.',
  },
}

export type Strings = typeof en
