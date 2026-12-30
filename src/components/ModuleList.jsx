import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'

export default function ModuleList({ items }) {
  const { t } = useLanguage()
  return (
    <ul className="modules">
      {items.map((item) => (
        <li key={item.slug}>
          <Link to={`/products/fdvu/${item.slug}`}>
            <strong>{item.title}</strong>
            <span>{item.summary}</span>
          </Link>
        </li>
      ))}
      {items.length % 2 === 1 && (
        <li>
          <Link to="/contact?topic=fdvu">
            <strong>{t('Something of your own', 'Noe eget')}</strong>
            <span>
              {t(
                'When a module does not cover the need, our developers adapt it or build a new one by agreement.',
                'Når en modul ikke dekker behovet, tilpasser utviklerne våre den eller bygger en ny etter avtale.',
              )}
            </span>
          </Link>
        </li>
      )}
    </ul>
  )
}
