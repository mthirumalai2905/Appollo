import { Link, useParams } from 'react-router-dom'
import ArrowLink from '../components/ArrowLink'
import Closing from '../components/Closing'
import PageHero from '../components/PageHero'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function CustomerPage() {
  const { t, data } = useLanguage()
  const { customers } = data
  const { slug } = useParams()
  const customer = customers.find((entry) => entry.slug === slug)
  usePageTitle(customer ? customer.name : t('Customers', 'Kunder'))

  if (!customer) {
    return (
      <PageHero title={t('We could not find that customer.', 'Vi fant ikke den kunden.')}>
        <ArrowLink to="/customers">{t('All customers', 'Alle kunder')}</ArrowLink>
      </PageHero>
    )
  }

  return (
    <>
      <PageHero title={customer.name} lead={customer.summary} />
      <section className="section section--ruled" data-theme="light">
        <div className="container split">
          <h2>{t('How they use Appollo', 'Slik bruker de Appollo')}</h2>
          <p className="module-body">{customer.body}</p>
        </div>
      </section>
      <section className="section section--mist" data-theme="light">
        <div className="container">
          <h2 className="label">{t('Other customers', 'Andre kunder')}</h2>
          <ul className="rows">
            {customers
              .filter((entry) => entry.slug !== customer.slug)
              .map((entry) => (
                <li key={entry.slug}>
                  <Link to={`/customers/${entry.slug}`}>
                    <strong>{entry.name}</strong>
                    <span>{entry.summary}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
      <Closing />
    </>
  )
}
