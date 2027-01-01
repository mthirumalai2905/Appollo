import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import AirApp from './pages/AirApp'
import Astrid from './pages/Astrid'
import Contact from './pages/Contact'
import CustomerPage from './pages/CustomerPage'
import Customers from './pages/Customers'
import Fdvu from './pages/Fdvu'
import Home from './pages/Home'
import ModulePage from './pages/ModulePage'
import Privacy from './pages/Privacy'
import Products from './pages/Products'
import Robots from './pages/Robots'
import ArrowLink from './components/ArrowLink'
import PageHero from './components/PageHero'
import { showRobots } from './data'
import { useLanguage } from './i18n'
import usePageTitle from './usePageTitle'

function NotFound() {
  const { t } = useLanguage()
  usePageTitle(t('Page not found', 'Fant ikke siden'))
  return (
    <PageHero title={t('We could not find that page.', 'Vi fant ikke den siden.')}>
      <ArrowLink to="/">{t('Back home', 'Til forsiden')}</ArrowLink>
    </PageHero>
  )
}

// Links to the old /platform addresses keep working.
function OldModule() {
  const { slug } = useParams()
  return (
    <Navigate to={slug === 'mobile' ? '/products/airapp' : `/products/fdvu/${slug}`} replace />
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="products/fdvu" element={<Fdvu />} />
        <Route path="products/fdvu/:slug" element={<ModulePage />} />
        <Route path="products/astrid" element={<Astrid />} />
        <Route path="products/airapp" element={<AirApp />} />
        <Route path="platform" element={<Navigate to="/products/fdvu" replace />} />
        <Route path="platform/:slug" element={<OldModule />} />
        <Route path="robots" element={showRobots ? <Robots /> : <Navigate to="/" replace />} />
        <Route path="about" element={<About />} />
        <Route path="customers" element={<Customers />} />
        <Route path="customers/:slug" element={<CustomerPage />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
