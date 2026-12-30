import PageHero from '../components/PageHero'
import { email } from '../data'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function Privacy() {
  const { t } = useLanguage()
  usePageTitle(t('Privacy policy', 'Personvern'))

  const parts = [
    [
      t('What you send us', 'Hva du sender oss'),
      t(
        `The contact form collects your name, organisation, email, phone number if you leave one, the topic you choose, and the message you write. Submitting the form opens a message in your own email app, addressed to ${email}. We receive it only if you send that email.`,
        `Kontaktskjemaet samler inn navn, organisasjon, e-post, telefonnummer hvis du oppgir det, temaet du velger og meldingen du skriver. Når du sender inn skjemaet, åpnes en melding i ditt eget e-postprogram, adressert til ${email}. Vi mottar den bare hvis du sender e-posten.`,
      ),
    ],
    [
      t('Why', 'Hvorfor'),
      t(
        'We use those details to reply to a demo request and to understand which product you want to see. We do not sell them, and this site does not run advertising trackers.',
        'Vi bruker opplysningene til å svare på forespørsler om demo og til å forstå hvilket produkt du vil se. Vi selger dem ikke, og nettstedet bruker ikke annonsesporing.',
      ),
    ],
    [
      t('Your language choice', 'Språkvalget ditt'),
      t(
        'The site picks Norwegian or English from your browser’s language and time zone. If you choose a language yourself, the choice is saved in your browser. Neither is sent to us.',
        'Nettstedet velger norsk eller engelsk ut fra språket og tidssonen i nettleseren din. Hvis du velger språk selv, lagres valget i nettleseren. Ingen av delene sendes til oss.',
      ),
    ],
    [
      t('How long', 'Hvor lenge'),
      t(
        'Correspondence is kept for as long as we need it to answer you and to keep a record of the conversation, then deleted when it is no longer needed for that purpose.',
        'Vi beholder korrespondansen så lenge vi trenger den for å svare deg og dokumentere samtalen. Deretter slettes den.',
      ),
    ],
    [
      t('Your rights', 'Rettighetene dine'),
      t(
        `You can ask what we hold about you, ask for a correction, or ask us to delete it, by writing to ${email}. You can also complain to Datatilsynet, the Norwegian Data Protection Authority.`,
        `Du kan be om innsyn i hva vi har lagret om deg, be om retting eller be oss slette det ved å skrive til ${email}. Du kan også klage til Datatilsynet.`,
      ),
    ],
  ]

  return (
    <>
      <PageHero title={t('Privacy policy', 'Personvern')} />
      <section className="section section--flush" data-theme="light">
        <div className="container prose prose--narrow">
          <p>
            {t(
              'This notice covers the Appollo website. It explains what happens to the details you send when you ask for a demo.',
              'Denne erklæringen gjelder Appollos nettsted. Den forklarer hva som skjer med opplysningene du sender når du ber om en demo.',
            )}
          </p>
          {parts.map(([title, text]) => (
            <div className="prose" key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
