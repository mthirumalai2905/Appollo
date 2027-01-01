import ArrowLink from '../components/ArrowLink'
import Closing from '../components/Closing'
import ModuleList from '../components/ModuleList'
import PageHero from '../components/PageHero'
import SceneImage from '../components/SceneImage'
import { showRobots } from '../data'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function Fdvu() {
  const { t, data } = useLanguage()
  const { included, modules, plans } = data
  usePageTitle('Appollo FDVU')

  const screens = [
    {
      image: '/images/fdvu-annual-wheel.jpg',
      title: t('The year, planned', 'Året, planlagt'),
      text: t('The annual wheel shows every recurring inspection, who is responsible, and the rule behind it.', 'Årshjulet viser alle faste kontroller, hvem som har ansvaret, og hvilken regel som ligger bak.'),
    },
    {
      image: '/images/fdvu-drawing.jpg',
      title: t('Notes on the drawing', 'Merknader på tegningen'),
      text: t('Mark what you find directly on the floor plan. The marks become a numbered list you can turn into deviations, actions or claims.', 'Marker funnene rett på plantegningen. Markeringene blir en nummerert liste som kan gjøres om til avvik, tiltak eller reklamasjoner.'),
    },
    {
      image: '/images/fdvu-sensors.jpg',
      title: t('Live readings', 'Målinger i sanntid'),
      text: t('Connected sensors show temperature, water leaks, and open doors and windows.', 'Tilkoblede sensorer viser temperatur, vannlekkasjer, og åpne dører og vinduer.'),
    },
  ]

  return (
    <>
      <PageHero
        title="Appollo FDVU"
        lead={t(
          'A complete, modular system for facility management. Choose the modules you need, and add more when the portfolio asks for it.',
          'Et komplett, modulbasert system for eiendomsdrift. Velg modulene dere trenger, og legg til flere når porteføljen krever det.',
        )}
      />

      <section className="stage" data-theme="light">
        <SceneImage className="stage__backdrop" src="/images/day-street.jpg" />
        <img
          className="stage__screen"
          src="/images/fdvu-properties.jpg"
          alt={t('Appollo FDVU showing a list of properties with photos and addresses', 'Appollo FDVU med en liste over eiendommer med bilder og adresser')}
        />
      </section>

      <section className="section" data-theme="light">
        <div className="container split">
          <h2>{t('From ring binder to one system', 'Fra ringperm til ett system')}</h2>
          <div className="prose">
            <p>
              {t(
                'For many property managers, fire safety and maintenance records still live in old ring binders and email printouts. Pages go missing, time is lost, and it is hard to show that the rules have been followed.',
                'Hos mange eiendomsforvaltere ligger dokumentasjonen av brannsikkerhet og vedlikehold fortsatt i gamle ringpermer og utskrifter av e-post. Ark forsvinner, tid går tapt, og det er vanskelig å vise at reglene er fulgt.',
              )}
            </p>
            <p>
              {t(
                'Appollo FDVU puts it in one web-based system, on desktop and mobile. It is built around NS 3456, internal control and preventive fire safety, with ready-made templates so you can start quickly.',
                'Appollo FDVU samler alt i ett nettbasert system, på PC og mobil. Det er bygget rundt NS 3456, internkontroll og forebyggende brannsikkerhet, med ferdige maler som gjør det raskt å komme i gang.',
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="section section--flush" data-theme="light">
        <div className="container screens">
          {screens.map((screen) => (
            <figure key={screen.image}>
              <div>
                <img src={screen.image} alt="" loading="lazy" />
              </div>
              <figcaption>
                <h3>{screen.title}</h3>
                <p>{screen.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        {showRobots && (
        <div className="container screens-more">
          <ArrowLink to="/robots">{t('More about sensors and robots', 'Mer om sensorer og roboter')}</ArrowLink>
        </div>
        )}
      </section>

      <section className="section section--mist" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('Modules', 'Moduler')}</h2>
          </div>
          <ModuleList items={modules} />
        </div>
      </section>

      <section className="section" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('One price per property, unlimited users', 'Én pris per eiendom, ubegrenset antall brukere')}</h2>
          </div>
          <div className="plans">
            {plans.map((plan) => (
              <article className="plan" key={plan.name}>
                <h3>{plan.name}</h3>
                <p>{plan.note}</p>
                {plan.groups.map((group) => (
                  <div key={group.label}>
                    <h4>{group.label}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush" data-theme="light">
        <div className="container split">
          <h2>{t('Included in every plan', 'Inkludert i alle pakker')}</h2>
          <div className="values">
            {[
              ...included,
              {
                title: t('Room for your own needs', 'Plass til egne behov'),
                text: t(
                  'Open APIs connect the system to the others you use. When a module does not cover the need, our developers adapt it or build a new one by agreement.',
                  'Åpne API-er kobler systemet til de andre dere bruker. Når en modul ikke dekker behovet, tilpasser utviklerne våre den eller bygger en ny etter avtale.',
                ),
              },
            ].map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Closing topic="fdvu" />
    </>
  )
}
