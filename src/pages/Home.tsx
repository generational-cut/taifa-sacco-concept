import { BrandShowcase } from '../components/home/BrandShowcase'
import { BranchTeaser } from '../components/home/BranchTeaser'
import { Hero } from '../components/home/Hero'
import { JoinCta } from '../components/home/JoinCta'
import { LatestNews } from '../components/home/LatestNews'
import { LoanTeaser } from '../components/home/LoanTeaser'
import { ProductTabs } from '../components/home/ProductTabs'
import { ServeMosaic } from '../components/home/ServeMosaic'
import { StatsBar } from '../components/home/StatsBar'
import { contacts } from '../lib/site'

export default function Home() {
  return (
    <>
      <title>{`${contacts.name} · ${contacts.tagline}`}</title>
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
