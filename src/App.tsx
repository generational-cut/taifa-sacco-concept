import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { I18nProvider } from './i18n/I18nProvider'
import About from './pages/About'
import Branches from './pages/Branches'
import Contact from './pages/Contact'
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
