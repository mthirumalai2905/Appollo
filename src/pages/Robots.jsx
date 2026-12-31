import ArrowLink from '../components/ArrowLink'
import Closing from '../components/Closing'
import PageHero from '../components/PageHero'
import SceneImage from '../components/SceneImage'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

// Sensors are in use today. Robots are where the platform is going, and the text must keep saying so.
export default function Robots() {
  const { t } = useLanguage()
  usePageTitle(t('Sensors and robots', 'Sensorer og roboter'))

  const sensors = [
    {
      title: t('Temperature', 'Temperatur'),
      text: t('See when a cold room, a server room or a flat is outside the range you expect.', 'Se når et kjølerom, et serverrom eller en leilighet er utenfor det dere forventer.'),
    },
    {
      title: t('Water', 'Vann'),
      text: t('Find a leak while it is still a puddle, and not a claim.', 'Oppdag lekkasjen mens den er en dam på gulvet, og ikke en forsikringssak.'),
    },
    {
      title: t('Doors and windows', 'Dører og vinduer'),
      text: t('Know what was left open before the last person has gone home.', 'Vit hva som står åpent før sistemann har gått hjem.'),
    },
    {
      title: t('Your other systems', 'De andre systemene deres'),
      text: t('Open APIs let equipment and other systems send their data to the same property record.', 'Med åpne API-er kan utstyr og andre systemer sende data til det samme eiendomsregisteret.'),
    },
  ]

  const steps = [
    {
      title: t('A sensor notices', 'En sensor merker det'),
      text: t('Water on the floor of a plant room, at ten past two at night.', 'Vann på gulvet i et teknisk rom, ti over to om natten.'),
    },
    {
      title: t('Astrid prepares', 'Astrid forbereder'),
      text: t('The right building, drawing and history are found, and a task is ready.', 'Riktig bygg, tegning og historikk er funnet, og en oppgave ligger klar.'),
    },
    {
      title: t('A robot takes a look', 'En robot tar en titt'),
      text: t('It goes to the room, sends pictures and reads the gauge.', 'Den går til rommet, sender bilder og leser av måleren.'),
    },
    {
      title: t('A person decides', 'Et menneske bestemmer'),
      text: t('You see what it saw, and choose what happens next. It is all logged on the building.', 'Du ser det den så, og velger hva som skjer videre. Alt loggføres på bygget.'),
    },
  ]

  return (
    <>
      <PageHero
        title={t('Buildings that notice, and robots that help', 'Bygg som sier fra, og roboter som hjelper til')}
        lead={t(
          'Sensors already report to Appollo. We are preparing the same platform for robots that can go and look.',
          'Sensorer rapporterer allerede til Appollo. Nå gjør vi den samme plattformen klar for roboter som kan gå og se etter.',
        )}
      />

      <section data-theme="light">
        <figure className="robot-stage">
          <SceneImage src="/images/robot-round.jpg" alt={t('A humanoid robot turning a valve in a plant room, with a four-legged robot and a cleaning robot behind it', 'En humanoid robot dreier på en ventil i et teknisk rom, med en firbeint robot og en vaskerobot bak')} />
          <figcaption className="container">
            {t('Illustration of where we are going.', 'Illustrasjon av hvor vi er på vei.')}
          </figcaption>
        </figure>
      </section>

      <section className="section" data-theme="light">
        <div className="container split">
          <div>
            <h2>{t('Today: the building reports', 'I dag: bygget sier fra')}</h2>
            <p>
              {t(
                'Connected IoT sensors show their readings in Appollo FDVU, next to the drawings, inspections and agreements for the same building.',
                'Tilkoblede IoT-sensorer viser målingene sine i Appollo FDVU, ved siden av tegninger, kontroller og avtaler for det samme bygget.',
              )}
            </p>
            <ArrowLink to="/products/fdvu/digital-twin">{t('See the digital twin', 'Se den digitale tvillingen')}</ArrowLink>
          </div>
          <div className="values values--two">
            {sensors.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('Next: robots on the round', 'Neste steg: roboter på runden')}</h2>
            <p>
              {t(
                'A robot is only useful if it knows the building. That knowledge is what Appollo has kept since 1997.',
                'En robot er bare nyttig hvis den kjenner bygget. Den kunnskapen har Appollo tatt vare på siden 1997.',
              )}
            </p>
          </div>
          <div className="robots">
            <figure>
              <img src="/images/robot-hand.jpg" alt="" loading="lazy" />
              <figcaption>
                <h3>{t('Humanoids', 'Humanoider')}</h3>
                <p>
                  {t(
                    'Buildings are made for people, with stairs, handles and valves. A robot with hands can work in them as they are.',
                    'Bygg er laget for mennesker, med trapper, håndtak og ventiler. En robot med hender kan jobbe i dem slik de er.',
                  )}
                </p>
              </figcaption>
            </figure>
            <figure>
              <img src="/images/robot-dog.jpg" alt="" loading="lazy" />
              <figcaption>
                <h3>{t('Inspection and cleaning robots', 'Inspeksjons- og vaskeroboter')}</h3>
                <p>
                  {t(
                    'Four legs for the nightly round through basements and plant rooms, and wheels for the long floors.',
                    'Fire bein til nattrunden gjennom kjellere og tekniske rom, og hjul til de lange gulvene.',
                  )}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" data-theme="light">
        <div className="container">
          <div className="head">
            <h2>{t('One night, from leak to decision', 'En natt, fra lekkasje til avgjørelse')}</h2>
            <p>{t('This is how we want sensors, Astrid and robots to work together.', 'Slik vil vi at sensorer, Astrid og roboter skal jobbe sammen.')}</p>
          </div>
          <ol className="night-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--flush" data-theme="light">
        <div className="container split">
          <h2>{t('Want to try it first?', 'Vil dere være først ute?')}</h2>
          <div className="prose">
            <p>
              {t(
                'We are looking for building owners who want to test robots together with us. Start with sensors now, and the building is ready when the robots are.',
                'Vi ser etter byggeiere som vil teste roboter sammen med oss. Begynn med sensorer nå, så er bygget klart når robotene er det.',
              )}
            </p>
            <ArrowLink to="/contact?topic=robots" solid>
              {t('Talk to us about a pilot', 'Snakk med oss om en pilot')}
            </ArrowLink>
          </div>
        </div>
      </section>

      <Closing topic="robots" />
    </>
  )
}
