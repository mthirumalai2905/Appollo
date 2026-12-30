import ArrowLink from '../components/ArrowLink'
import Closing from '../components/Closing'
import PageHero from '../components/PageHero'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function AirApp() {
  const { t } = useLanguage()
  usePageTitle('AirApp')

  const tasks = [
    t('See today’s tasks', 'Se dagens oppgaver'),
    t('Carry out inspections', 'Utfør kontroller'),
    t('Report deviations with photos and a mark on the drawing', 'Meld avvik med bilder og markering på tegningen'),
    t('Create claims', 'Opprett reklamasjoner'),
    t('Complete work orders and tasks', 'Fullfør arbeidsordrer og oppgaver'),
    t('Close deviations and actions while you are still on site', 'Lukk avvik og tiltak mens du fortsatt er på stedet'),
    t('Find the contacts for the property', 'Finn kontaktpersonene for eiendommen'),
  ]

  return (
    <>
      <PageHero
        title="AirApp"
        lead={t('The building in your pocket, for the people who do the round.', 'Bygget i lomma, for dem som går runden.')}
      />

      <section className="stage stage--phones" data-theme="light">
        <img className="stage__backdrop" src="/images/day-close.jpg" alt="" />
        <img
          className="stage__phone"
          src="/images/airapp-menu.jpg"
          alt={t('The AirApp menu, with inspections, work orders and deviations', 'Menyen i AirApp, med kontroller, arbeidsordrer og avvik')}
        />
        <img
          className="stage__phone"
          src="/images/airapp-deviation.jpg"
          alt={t('Registering a deviation with a photo in AirApp', 'Registrering av et avvik med bilde i AirApp')}
        />
      </section>

      <section className="section" data-theme="light">
        <div className="container split">
          <div>
            <h2>{t('Finish the job where the job is', 'Gjør ferdig jobben der den er')}</h2>
            <p>
              {t(
                'What you register on site is on the property at once, so nobody has to write it up again at a desk.',
                'Det du registrerer på stedet, ligger på eiendommen med en gang. Ingen trenger å skrive det inn på nytt ved en pult.',
              )}
            </p>
          </div>
          <ul className="points">
            {tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--mist" data-theme="light">
        <div className="container pair">
          <article>
            <h3>{t('Included with Appollo FDVU', 'Inkludert i Appollo FDVU')}</h3>
            <p>{t('The app is included for the modules you use, with unlimited users.', 'Appen er inkludert for modulene dere bruker, med ubegrenset antall brukere.')}</p>
            <ArrowLink to="/products/fdvu">{t('See the modules', 'Se modulene')}</ArrowLink>
          </article>
          <article>
            <h3>{t('Available under your own brand', 'Tilgjengelig med deres egen profil')}</h3>
            <p>{t('Service companies can offer AirApp to their customers with their own name and logo.', 'Serviceselskaper kan tilby AirApp til kundene sine med eget navn og egen logo.')}</p>
            <ArrowLink to="/contact?topic=airapp">{t('Talk to us', 'Snakk med oss')}</ArrowLink>
          </article>
        </div>
      </section>

      <Closing topic="airapp" />
    </>
  )
}
