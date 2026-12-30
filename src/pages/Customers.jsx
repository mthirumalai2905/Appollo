import { Link } from 'react-router-dom'
import Closing from '../components/Closing'
import PageHero from '../components/PageHero'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function Customers() {
  const { t, data } = useLanguage()
  const { buildings, customers, partners } = data
  usePageTitle(t('Customers', 'Kunder'))

  const more = partners.filter((name) => !customers.some((customer) => customer.name === name))

  return (
    <>
      <PageHero
        title={t('In use every day', 'I bruk hver dag')}
        lead={t(
          'Caretakers, inspectors, tenants and managers use Appollo to look after buildings across Norway, from nursing homes and schools to museums and churches.',
          'Vaktmestere, kontrollører, leietakere og forvaltere bruker Appollo til å ta vare på bygg i Norge, fra sykehjem og skoler til museer og kirker.',
        )}
      />
      <section className="section section--flush" data-theme="light">
        <div className="container">
          <ul className="rows rows--large">
            {customers.map((customer) => (
              <li key={customer.slug}>
                <Link to={`/customers/${customer.slug}`}>
                  <strong>{customer.name}</strong>
                  <span>{customer.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="also">
            {t('Also customers:', 'Også kunder:')} {more.join(', ')}.
          </p>
        </div>
      </section>
      <section className="section section--mist" data-theme="light">
        <div className="container">
          <h2 className="label">{t('Some of the buildings', 'Noen av byggene')}</h2>
          <p className="names">{buildings.join(', ')}</p>
        </div>
      </section>
      <Closing />
    </>
  )
}
