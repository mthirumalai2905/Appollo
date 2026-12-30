import { useParams } from 'react-router-dom'
import ArrowLink from '../components/ArrowLink'
import Closing from '../components/Closing'
import ModuleList from '../components/ModuleList'
import PageHero from '../components/PageHero'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function ModulePage() {
  const { t, data } = useLanguage()
  const { modules } = data
  const { slug } = useParams()
  const index = modules.findIndex((entry) => entry.slug === slug)
  const item = modules[index]
  usePageTitle(item ? item.title : 'Appollo FDVU')

  if (!item) {
    return (
      <PageHero title={t('We could not find that module.', 'Vi fant ikke den modulen.')}>
        <ArrowLink to="/products/fdvu">{t('All modules', 'Alle moduler')}</ArrowLink>
      </PageHero>
    )
  }

  const next = [1, 2, 3, 4].map((step) => modules[(index + step) % modules.length])

  return (
    <>
      <PageHero title={item.title} lead={item.lead} />
      {item.screen && (
        <section className="container module-screen" data-theme="light">
          <img src={item.screen} alt="" />
        </section>
      )}
      <section className="section section--ruled" data-theme="light">
        <div className="container split">
          <p className="module-body">{item.body}</p>
          <ul className="points">
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--mist" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('More modules', 'Flere moduler')}</h2>
            <ArrowLink to="/products/fdvu">{t('See all modules', 'Se alle modulene')}</ArrowLink>
          </div>
          <ModuleList items={next} />
        </div>
      </section>
      <Closing topic="fdvu" />
    </>
  )
}
