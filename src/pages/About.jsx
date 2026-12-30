import ArrowLink from '../components/ArrowLink'
import Closing from '../components/Closing'
import PageHero from '../components/PageHero'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function About() {
  const { t, data } = useLanguage()
  const { address, values, videos } = data
  usePageTitle(t('About', 'Om oss'))

  return (
    <>
      <PageHero
        title={t('Software for the people who look after buildings', 'Programvare for dem som tar vare på bygg')}
        lead={t('From Oslo, since 1997.', 'Fra Oslo, siden 1997.')}
      />
      <img className="wide-image" src={videos.heroPoster} alt={t('Bjørvika in Oslo', 'Bjørvika i Oslo')} />

      <section className="section" data-theme="light">
        <div className="container story">
          <article>
            <h2>{t('Where we come from', 'Hvor vi kommer fra')}</h2>
            <p>
              {t(
                'Appollo started as a partnership in 1997 and became a limited company in 2008. The system has grown with its customers, and with the rules for internal control, fire safety and documentation.',
                'Appollo startet som et ansvarlig selskap i 1997 og ble aksjeselskap i 2008. Systemet har vokst sammen med kundene, og med reglene for internkontroll, brannsikkerhet og dokumentasjon.',
              )}
            </p>
          </article>
          <article>
            <h2>{t('Where we are going', 'Hvor vi er på vei')}</h2>
            <p>
              {t(
                'We are bringing sensors and AI into everyday maintenance, so the system can help with the work and not only record it.',
                'Vi tar sensorer og KI inn i det daglige vedlikeholdet, så systemet kan hjelpe til med arbeidet og ikke bare registrere det.',
              )}
            </p>
            <ArrowLink to="/products/astrid">{t('Meet Astrid', 'Møt Astrid')}</ArrowLink>
          </article>
          <article>
            <h2>{t('Where to find us', 'Her finner du oss')}</h2>
            <p>
              {t('At Fyrstikktorget, Helsfyr:', 'På Fyrstikktorget, Helsfyr:')} {address}.
            </p>
          </article>
        </div>
      </section>

      <section className="section section--mist" data-theme="light">
        <div className="container split">
          <h2>{t('What we hold ourselves to', 'Dette står vi for')}</h2>
          <div className="values">
            {values.map((value) => (
              <article key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Closing />
    </>
  )
}
