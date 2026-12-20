import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { I18nProvider } from './i18n/I18nProvider'
import Home from './pages/Home'

// Home ships in the main bundle; every other page (and Leaflet, with /branches and /contact) loads when
// first visited. Layout wraps the pages in one Suspense.
const About = lazy(() => import('./pages/About'))
const Branches = lazy(() => import('./pages/Branches'))
const Contact = lazy(() => import('./pages/Contact'))
const Credits = lazy(() => import('./pages/Credits'))
const Diaspora = lazy(() => import('./pages/Diaspora'))
const Leadership = lazy(() => import('./pages/Leadership'))
const Membership = lazy(() => import('./pages/Membership'))
const News = lazy(() => import('./pages/News'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Partners = lazy(() => import('./pages/Partners'))
const Products = lazy(() => import('./pages/Products'))
const Property = lazy(() => import('./pages/Property'))
const Stories = lazy(() => import('./pages/Stories'))

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="leadership" element={<Leadership />} />
            <Route path="products" element={<Products />} />
            <Route path="branches" element={<Branches />} />
            <Route path="membership" element={<Membership />} />
            <Route path="news" element={<News />} />
            <Route path="credits" element={<Credits />} />
            <Route path="contact" element={<Contact />} />
            <Route path="stories" element={<Stories />} />
            <Route path="partners" element={<Partners />} />
            <Route path="diaspora" element={<Diaspora />} />
            <Route path="property" element={<Property />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  )
}
