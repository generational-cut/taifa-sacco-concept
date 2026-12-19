import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { I18nProvider } from './i18n/I18nProvider'
import About from './pages/About'
import Contact from './pages/Contact'
import Credits from './pages/Credits'
import Diaspora from './pages/Diaspora'
import Home from './pages/Home'
import Leadership from './pages/Leadership'
import Membership from './pages/Membership'
import News from './pages/News'
import NotFound from './pages/NotFound'
import Partners from './pages/Partners'
import Products from './pages/Products'
import Property from './pages/Property'
import Stories from './pages/Stories'

// Leaflet is only needed on /branches, so it loads with that page.
const Branches = lazy(() => import('./pages/Branches'))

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
            <Route
              path="branches"
              element={
                <Suspense fallback={<div className="min-h-[70svh] bg-forest" />}>
                  <Branches />
                </Suspense>
              }
            />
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
