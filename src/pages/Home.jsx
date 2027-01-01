import { useState } from 'react'
import { Link } from 'react-router-dom'
import ArrowLink from '../components/ArrowLink'
import BackgroundVideo from '../components/BackgroundVideo'
import Closing from '../components/Closing'
import ModuleList from '../components/ModuleList'
import AstridDemo from '../components/AstridDemo'
import ProductCards from '../components/ProductCards'
import RevealText from '../components/RevealText'
import SceneImage from '../components/SceneImage'
import Story from '../components/Story'
import { showRobots } from '../data'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function Home() {
  const { t, data } = useLanguage()
  const { buildings, customers, faqs, included, modules, partners, plans, videos } = data
  usePageTitle('')
  const [openFaq, setOpenFaq] = useState(0)
  const others = partners.filter((name) => !customers.some((customer) => customer.name === name))

  const roles = [
    {
      title: t('The caretaker', 'Vaktmesteren'),
      text: t(
        'Sees today’s tasks in AirApp, does the inspection and closes the deviation while still on site.',
        'Ser dagens oppgaver i AirApp, gjør kontrollen og lukker avviket mens hen fortsatt er på stedet.',
      ),
    },
    {
      title: t('The property manager', 'Forvalteren'),
      text: t(
        'Has one list of everything still open, for one building or the whole portfolio.',
        'Har én liste over alt som fortsatt er åpent, for ett bygg eller hele porteføljen.',
      ),
    },
    {
      title: t('The supplier', 'Leverandøren'),
      text: t(
        'Gets a work order with the photos, the drawing and the history attached.',
        'Får en arbeidsordre med bilder, tegning og historikk vedlagt.',
      ),
    },
    {
      title: t('The supervisory authority', 'Tilsynsmyndigheten'),
      text: t(
        'Can be given access, and see that inspections and fire measures have been followed up.',
        'Kan få tilgang, og se at kontroller og branntiltak er fulgt opp.',
      ),
    },
  ]

  const rules = [
    { title: 'NS 3456', text: t('FDV documentation, set up according to the 2022 standard.', 'FDV-dokumentasjon, satt opp etter standarden fra 2022.') },
    { title: 'NS 3424', text: t('Condition assessments that maintenance can be planned from.', 'Tilstandsvurderinger som vedlikeholdet kan planlegges ut fra.') },
    { title: t('Fire safety', 'Brannsikkerhet'), text: t('Fire measures and inspections, kept on record with ORRABrann.', 'Branntiltak og kontroller, dokumentert med ORRABrann.') },
    { title: t('Internal control', 'Internkontroll'), text: t('An alert before a task is due, and when one is missed.', 'Varsel før en oppgave forfaller, og når en er glemt.') },
  ]

  return (
    <>
      <section className="hero" data-theme="dark">
        <BackgroundVideo className="hero__media" src={videos.hero} poster={videos.heroPoster} />
        <div className="container hero__content">
          <h1>
            {t(
              <>
                Norway’s trusted platform for <span className="nowrap">end-to-end</span> building operations
              </>,
              'Norges pålitelige plattform for hele eiendomsdriften',
            )}
          </h1>
          <div className="hero__side">
            <p>
              {t(
                '5,000 registered users and 4,562 buildings, from nursing homes to museums.',
                '5 000 registrerte brukere og 4 562 bygninger, fra sykehjem til museer.',
              )}
            </p>
            <ArrowLink to="/contact" solid>
              {t('Book a demo', 'Book en demo')}
            </ArrowLink>
          </div>
        </div>
      </section>

      <section className="section section--statement" data-theme="light">
        <div className="container">
          <RevealText
            text={t(
              'Since 1997, we have helped the people who look after buildings get maintenance, inspections, documentation and fire safety out of the ring binder and into one system.',
              'Siden 1997 har vi hjulpet dem som tar vare på bygg med å få vedlikehold, kontroller, dokumentasjon og brannsikkerhet ut av ringpermen og inn i ett system.',
            )}
          />
        </div>
      </section>

      <section className="section section--flush" data-theme="light">
        <div className="container">
          <ProductCards />
        </div>
      </section>

      <section className="section section--mist" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('From the list to the finished job', 'Fra listen til ferdig jobb')}</h2>
            <p>
              {t(
                'These are real screens from Appollo FDVU. Follow a building through an ordinary week.',
                'Dette er ekte skjermbilder fra Appollo FDVU. Følg et bygg gjennom en vanlig uke.',
              )}
            </p>
          </div>
          <Story />
        </div>
      </section>

      <section className="astrid astrid-section" data-theme="dark">
        <div className="container">
          <div className="astrid-head">
            <h2>{t('Ask Astrid', 'Spør Astrid')}</h2>
            <div>
              <p>
                {t(
                  'Astrid finds the answer, prepares the work and waits for your yes. Try it here.',
                  'Astrid finner svaret, forbereder arbeidet og venter på ditt ja. Prøv selv her.',
                )}
              </p>
              <ArrowLink to="/products/astrid">{t('Meet Astrid', 'Møt Astrid')}</ArrowLink>
            </div>
          </div>
          <AstridDemo />
        </div>
      </section>

      {showRobots && (
      <section className="robot-band" data-theme="light">
        <SceneImage src="/images/robot-walk.jpg" alt={t('A humanoid robot walking its round through a sunlit technical hall', 'En humanoid robot går runden gjennom en solfylt teknisk hall')} />
        <div className="container">
          <h2>{t('The next colleague may be a robot', 'Den neste kollegaen kan være en robot')}</h2>
          <div>
            <p>
              {t(
                'Sensors already tell Appollo about heat, water and open doors. We are preparing the platform for humanoids and inspection robots that can go and look.',
                'Sensorer forteller allerede Appollo om varme, vann og åpne dører. Nå gjør vi plattformen klar for humanoider og inspeksjonsroboter som kan gå og se etter.',
              )}
            </p>
            <ArrowLink to="/robots">{t('Sensors and robots', 'Sensorer og roboter')}</ArrowLink>
          </div>
        </div>
      </section>
      )}

      <section className="section" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('Everything a building needs you to remember', 'Alt bygget trenger at du husker')}</h2>
            <p>
              {t(
                'Choose the modules you need now, and add more when the portfolio asks for it.',
                'Velg modulene dere trenger nå, og legg til flere når porteføljen krever det.',
              )}
            </p>
          </div>
          <ModuleList items={modules} />
        </div>
      </section>

      <section className="picture" data-theme="light">
        <div className="container">
          <h2>{t('Built for the Norwegian rules', 'Laget for det norske regelverket')}</h2>
          <dl className="rules">
            {rules.map((rule) => (
              <div key={rule.title}>
                <dt>{rule.title}</dt>
                <dd>{rule.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <SceneImage src="/images/day-street.jpg" />
      </section>

      <section className="section" data-theme="light">
        <div className="container people">
          <div className="people__image">
            <img src="/images/day-door.jpg" alt="" />
          </div>
          <div>
            <h2>{t('One record, and everyone who needs it', 'Ett register, for alle som trenger det')}</h2>
            <div className="people__list">
              {roles.map((role) => (
                <article key={role.title}>
                  <h3>{role.title}</h3>
                  <p>{role.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--mist" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('In use every day', 'I bruk hver dag')}</h2>
            <p>
              {t('In buildings like', 'I bygg som')} {buildings.slice(0, -1).join(', ')} {t('and', 'og')} {buildings.at(-1)}.
            </p>
          </div>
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
            {t('Also customers:', 'Også kunder:')} {others.join(', ')}.
          </p>
        </div>
      </section>

      <section className="section" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('One price per property, unlimited users', 'Én pris per eiendom, ubegrenset antall brukere')}</h2>
            <ArrowLink to="/products/fdvu">{t('Compare the plans', 'Sammenlign pakkene')}</ArrowLink>
          </div>
          <div className="plans">
            {plans.map((plan) => (
              <article className="plan" key={plan.name}>
                <h3>{plan.name}</h3>
                <p>{plan.note}</p>
                <ul>
                  {plan.groups[0].items.slice(0, 5).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="included">
            {included.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush" data-theme="light">
        <div className="container split">
          <h2>{t('Questions we often get', 'Spørsmål vi ofte får')}</h2>
          <div className="faq">
            {faqs.map((item, index) => {
              const open = openFaq === index
              return (
                <div className={`faq__item${open ? ' is-open' : ''}`} key={item.q}>
                  <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : index)}>
                    {item.q}
                    <span aria-hidden="true" />
                  </button>
                  {open && <p>{item.a}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Closing />
    </>
  )
}
