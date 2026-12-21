import { BrandShowcase } from '../components/home/BrandShowcase'
import { BranchTeaser } from '../components/home/BranchTeaser'
import { Hero } from '../components/home/Hero'
import { JoinCta } from '../components/home/JoinCta'
import { LatestNews } from '../components/home/LatestNews'
import { LoanTeaser } from '../components/home/LoanTeaser'
import { ProductTabs } from '../components/home/ProductTabs'
import { ServeMosaic } from '../components/home/ServeMosaic'
import { StatsBar } from '../components/home/StatsBar'
import { useI18n } from '../i18n/context'
import { contacts } from '../lib/site'

export default function Home() {
  const { t, lang } = useI18n()
  const motto = lang === 'en' ? contacts.tagline : `${t.pages.home.title} ${t.pages.home.accent}`
  return (
    <>
      <title>{`${contacts.name} · ${motto}`}</title>
      <Hero />
      <StatsBar />
      <BrandShowcase />
      <ServeMosaic />
      <ProductTabs />
      <LoanTeaser />
      <BranchTeaser />
      <LatestNews />
      <JoinCta />
    </>
  )
}
