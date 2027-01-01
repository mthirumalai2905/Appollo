import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { address, linkedin, phone, phoneHref, showRobots } from '../data'
import { useLanguage } from '../i18n'
import { products } from '../products'
import useSmoothScroll from '../useSmoothScroll'

const links = [
  ...(showRobots ? [{ to: '/robots', label: ['Sensors and robots', 'Sensorer og roboter'] }] : []),
  { to: '/about', label: ['About', 'Om oss'] },
  { to: '/customers', label: ['Customers', 'Kunder'] },
  { to: '/contact', label: ['Contact', 'Kontakt'] },
]

function Brand() {
  const { t } = useLanguage()
  return (
    <NavLink to="/" className="brand" aria-label={t('Appollo home', 'Appollo, til forsiden')} end>
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 0h14v14H0V0zm18 0h14v14H18V0zM0 18h14v14H0V18zm22 4h10v10H22V22z"
        />
      </svg>
      <span>Appollo</span>
    </NavLink>
  )
}

function LanguageSwitch() {
  const { lang, choose } = useLanguage()
  return (
    <div className="language" role="group" aria-label="Språk / Language">
      <button type="button" lang="nb" aria-pressed={lang === 'no'} onClick={() => choose('no')}>
        Norsk
      </button>
      <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => choose('en')}>
        English
      </button>
    </div>
  )
}

function ProductsMenu() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      ref.current?.querySelector('button').focus()
    }
    const onPointer = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div className="products-menu" ref={ref}>
      <button
        type="button"
        className={pathname.startsWith('/products') ? 'active' : undefined}
        aria-expanded={open}
        aria-controls="products-panel"
        onClick={() => setOpen((value) => !value)}
      >
        {t('Products', 'Produkter')}
      </button>
      <div className="products-menu__panel" id="products-panel" hidden={!open}>
        {products.map((product) => (
          <Link key={product.to} to={product.to} onClick={() => setOpen(false)}>
            <span className={`tile tile--${product.to.split('/').pop()}`}>
              <img src={product.image} alt="" loading="lazy" />
            </span>
            <strong>{product.name}</strong>
            <span>{t(...product.line)}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default function Layout() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [onDark, setOnDark] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useSmoothScroll(open)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  // The header takes its colour from the section below it. It leaves on the way down and returns on the way up.
  useEffect(() => {
    let last = window.scrollY
    const update = () => {
      const probe = 36
      let dark = false
      document.querySelectorAll('[data-theme]').forEach((node) => {
        const rect = node.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom >= probe) {
          dark = node.getAttribute('data-theme') === 'dark'
        }
      })
      const y = window.scrollY
      setOnDark(dark)
      setScrolled(y > 40)
      if (y < 160 || y < last - 4) setHidden(false)
      else if (y > last + 4) setHidden(true)
      last = y
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setOpen(false)
  const headerClass = [
    'header',
    onDark ? 'is-dark' : 'is-light',
    scrolled && 'is-scrolled',
    hidden && !open && 'is-hidden',
    open && 'is-menu',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={headerClass}>
        <Brand />
        <nav className="header__links" aria-label={t('Primary', 'Hovedmeny')}>
          <ProductsMenu />
          {links.slice(0, 3).map((link) => (
            <NavLink key={link.to} to={link.to}>
              {t(...link.label)}
            </NavLink>
          ))}
        </nav>
        <div className="header__end">
          <LanguageSwitch />
          <Link className="header__cta" to="/contact">
            {t('Book a demo', 'Book en demo')}
          </Link>
          <button
            className={`menu-btn${open ? ' is-open' : ''}`}
            type="button"
            aria-expanded={open}
            aria-label={open ? t('Close menu', 'Lukk menyen') : t('Open menu', 'Åpne menyen')}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <button
          className="menu__backdrop"
          type="button"
          aria-label={t('Close menu', 'Lukk menyen')}
          tabIndex={open ? 0 : -1}
          onClick={close}
        />
        <div className="menu__panel" data-lenis-prevent role="dialog" aria-modal="true" aria-label={t('Menu', 'Meny')}>
          <nav className="menu__links" aria-label={t('Menu', 'Meny')}>
            <NavLink to="/" end onClick={close}>
              {t('Home', 'Forsiden')}
            </NavLink>
            <NavLink to="/products" end onClick={close}>
              {t('Products', 'Produkter')}
            </NavLink>
            <div className="menu__sub">
              {products.map((product) => (
                <NavLink key={product.to} to={product.to} onClick={close}>
                  {product.name}
                </NavLink>
              ))}
            </div>
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={close}>
                {t(...link.label)}
              </NavLink>
            ))}
          </nav>
          <div className="menu__meta">
            <LanguageSwitch />
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer" data-theme="dark">
        <div className="container">
          <div className="site-footer__main">
            <Brand />
            <nav aria-label={t('Products', 'Produkter')}>
              {products.map((product) => (
                <Link key={product.to} to={product.to}>
                  {product.name}
                </Link>
              ))}
            </nav>
            <nav aria-label={t('Company', 'Selskapet')}>
              {links.map((link) => (
                <Link key={link.to} to={link.to}>
                  {t(...link.label)}
                </Link>
              ))}
            </nav>
            <address>
              Appollo IT Consulting AS
              <br />
              {address}
              <br />
              <a href={phoneHref}>{phone}</a>
            </address>
          </div>
          <div className="site-footer__legal">
            <span>© {new Date().getFullYear()} Appollo</span>
            <Link to="/privacy">{t('Privacy policy', 'Personvern')}</Link>
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <LanguageSwitch />
          </div>
        </div>
      </footer>
    </>
  )
}
