import { Link } from 'react-router-dom'
import AstridDemo from '../components/AstridDemo'
import SceneImage from '../components/SceneImage'
import { showRobots } from '../data'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function Astrid() {
  const { t } = useLanguage()
  usePageTitle('Astrid AI')

  const jobs = [
    {
      title: t('Find the answer', 'Finne svaret'),
      text: t(
        'Ask in plain language. Astrid looks through properties, inspections, deviations and documents, and tells you where the answer comes from.',
        'Spør med vanlige ord. Astrid leter i eiendommer, kontroller, avvik og dokumenter, og forteller hvor svaret kommer fra.',
      ),
      ask: t('“Which buildings have open fire deviations?”', '«Hvilke bygg har åpne brannavvik?»'),
    },
    {
      title: t('Prepare the work', 'Forberede arbeidet'),
      text: t(
        'Work orders, deviations and claims are written for you, with the right building, photos and supplier in place.',
        'Arbeidsordrer, avvik og reklamasjoner skrives for deg, med riktig bygg, bilder og leverandør på plass.',
      ),
      ask: t('“Make a claim for the leaking roof.”', '«Lag en reklamasjon på taklekkasjen.»'),
    },
    {
      title: t('Follow it up', 'Følge det opp'),
      text: t(
        'Astrid watches what is due and what has gone quiet, and tells you while there is still time to act.',
        'Astrid følger med på hva som forfaller og hva som har stoppet opp, og sier fra mens det ennå er tid til å gjøre noe.',
      ),
      ask: t('“Remind the supplier if they have not replied by Thursday.”', '«Purr på leverandøren hvis de ikke har svart innen torsdag.»'),
    },
    {
      title: t('Connect the building', 'Koble sammen bygget'),
      text: t(
        'Sensors, equipment and the other systems you use can be connected, so a reading in a plant room can become a task for the right person.',
        'Sensorer, utstyr og de andre systemene dere bruker kan kobles til, så en måling i et teknisk rom kan bli en oppgave til riktig person.',
      ),
      ask: t('“Tell operations if the server room gets too warm.”', '«Si fra til driften hvis serverrommet blir for varmt.»'),
    },
  ]

  const rules = [
    {
      title: t('It asks first', 'Spør først'),
      text: t(
        'Astrid prepares. Nothing is sent, ordered or changed until you approve it.',
        'Astrid forbereder. Ingenting sendes, bestilles eller endres før du godkjenner det.',
      ),
    },
    {
      title: t('It has your access, not more', 'Har din tilgang, ikke mer'),
      text: t(
        'Astrid works within the roles and permissions you already have.',
        'Astrid jobber innenfor rollene og tilgangene du allerede har.',
      ),
    },
    {
      title: t('It leaves a record', 'Etterlater dokumentasjon'),
      text: t(
        'What was done, and who approved it, is logged on the building.',
        'Hva som ble gjort, og hvem som godkjente det, loggføres på bygget.',
      ),
    },
  ]

  return (
    <div className="astrid">
      <section className="astrid-hero" data-theme="dark">
        <SceneImage className="astrid-hero__media" src="/astrid/night.jpg" />
        <div className="container astrid-hero__content">
          <img className="astrid-hero__logo" src="/astrid/logo.svg" alt="Astrid AI" />
          <h1>{t('The light is on.', 'Lyset er på.')}</h1>
          <p>
            {t(
              'Astrid is the AI assistant for facility management. Ask about your buildings, and get the work done.',
              'Astrid er KI-assistenten for eiendomsdrift. Spør om byggene dine, og få jobben gjort.',
            )}
          </p>
          <Link className="astrid-button" to="/contact?topic=astrid">
            {t('See Astrid in a demo', 'Se Astrid i en demo')}
          </Link>
        </div>
      </section>

      <section className="astrid-section" data-theme="dark">
        <div className="container">
          <div className="astrid-head">
            <h2>{t('Try a conversation', 'Prøv en samtale')}</h2>
            <p>
              {t(
                'The windows show what Astrid is doing. When a decision is yours, the door opens.',
                'Vinduene viser hva Astrid gjør. Når avgjørelsen er din, åpnes døren.',
              )}
            </p>
          </div>
          <AstridDemo />
        </div>
      </section>

      <section className="astrid-section astrid-section--light" data-theme="light">
        <div className="container">
          <h2>{t('What Astrid does for you', 'Dette gjør Astrid for deg')}</h2>
          <div className="astrid-jobs">
            {jobs.map((job) => (
              <article key={job.title}>
                <h3>{job.title}</h3>
                <p>{job.text}</p>
                <p className="astrid-jobs__ask">{job.ask}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="astrid-door" data-theme="dark">
        <SceneImage className="astrid-hero__media" src="/astrid/door-open.jpg" />
        <div className="container">
          <h2>{t('Astrid prepares. You decide.', 'Astrid forbereder. Du bestemmer.')}</h2>
          <div className="astrid-rules">
            {rules.map((rule) => (
              <article key={rule.title}>
                <h3>{rule.title}</h3>
                <p>{rule.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {showRobots && (
      <section className="astrid-door astrid-robot" data-theme="dark">
        <SceneImage className="astrid-hero__media" src="/astrid/robot-night.jpg" alt={t('A humanoid robot outside Astrid’s open, lit door at night', 'En humanoid robot utenfor Astrids åpne, opplyste dør om natten')} />
        <div className="container">
          <div>
            <h2>{t('One day, Astrid will have hands', 'En dag får Astrid hender')}</h2>
            <p>
              {t(
                'We are preparing Astrid to work with humanoids and inspection robots. The rule stays the same: you decide.',
                'Vi forbereder Astrid på å jobbe med humanoider og inspeksjonsroboter. Regelen er den samme: Du bestemmer.',
              )}
            </p>
            <Link className="text-link" to="/robots">
              {t('Sensors and robots', 'Sensorer og roboter')}
            </Link>
          </div>
        </div>
      </section>
      )}

      <section className="astrid-section" data-theme="dark">
        <div className="container astrid-end">
          <h2>{t('Works with what you already have', 'Virker sammen med det dere allerede har')}</h2>
          <div>
            <p>
              {t(
                'Astrid builds on the property record in Appollo FDVU, and the people on site get their tasks in AirApp.',
                'Astrid bygger på eiendomsregisteret i Appollo FDVU, og de som er ute i bygget får oppgavene sine i AirApp.',
              )}
            </p>
            <p className="astrid-end__links">
              <Link to="/products/fdvu">Appollo FDVU</Link>
              <Link to="/products/airapp">AirApp</Link>
            </p>
            <Link className="astrid-button" to="/contact?topic=astrid">
              {t('See Astrid in a demo', 'Se Astrid i en demo')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
