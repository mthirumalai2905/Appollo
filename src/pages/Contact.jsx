import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { address, email, phone, phoneHref, showRobots } from '../data'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

const topics = [
  { id: 'fdvu', label: ['Appollo FDVU', 'Appollo FDVU'] },
  { id: 'astrid', label: ['Astrid AI', 'Astrid AI'] },
  { id: 'airapp', label: ['AirApp', 'AirApp'] },
  ...(showRobots ? [{ id: 'robots', label: ['Sensors and robots', 'Sensorer og roboter'] }] : []),
  { id: 'fire', label: ['Fire safety (ORRABrann)', 'Brannsikkerhet (ORRABrann)'] },
  { id: 'unsure', label: ['Not sure yet', 'Ikke sikker ennå'] },
]

export default function Contact() {
  const { t } = useLanguage()
  const [params] = useSearchParams()
  const [sent, setSent] = useState(false)
  usePageTitle(t('Contact', 'Kontakt'))

  const asked = topics.some((topic) => topic.id === params.get('topic')) ? params.get('topic') : 'fdvu'

  function onSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = (name) => String(form.get(name) || '')
    const topic = topics.find((entry) => entry.id === value('topic'))
    const body = [
      `${t('Name', 'Navn')}: ${value('name')}`,
      `${t('Organisation', 'Organisasjon')}: ${value('organisation')}`,
      `${t('Email', 'E-post')}: ${value('email')}`,
      `${t('Phone', 'Telefon')}: ${value('phone')}`,
      `${t('Topic', 'Tema')}: ${t(...topic.label)}`,
      '',
      value('message'),
    ].join('\n')
    const subject = `${t('Demo request from', 'Forespørsel om demo fra')} ${value('organisation') || value('name')}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <section className="page-hero contact" data-theme="light">
        <div className="container split">
            <div>
              <h1>{t('Book a demo', 'Book en demo')}</h1>
              <p className="lead">
                {t(
                  'Tell us about the portfolio and what you want to see.',
                  'Fortell oss om porteføljen og hva dere vil se.',
                )}
              </p>
              <dl className="contact-facts">
                <div>
                  <dt>{t('Email', 'E-post')}</dt>
                  <dd>
                    <a href={`mailto:${email}`}>{email}</a>
                  </dd>
                </div>
                <div>
                  <dt>{t('Phone', 'Telefon')}</dt>
                  <dd>
                    <a href={phoneHref}>{phone}</a>
                  </dd>
                </div>
                <div>
                  <dt>{t('Office', 'Kontor')}</dt>
                  <dd>{address}</dd>
                </div>
              </dl>
            </div>

            {sent ? (
              <div className="form-success">
                <h3>{t('Your email app should be open.', 'E-postprogrammet ditt skal nå være åpent.')}</h3>
                <p>
                  {t(
                    `Send the message to reach us. If nothing opened, write to ${email}.`,
                    `Send meldingen for å nå oss. Hvis ingenting åpnet seg, kan du skrive til ${email}.`,
                  )}
                </p>
              </div>
            ) : (
              <form className="demo-form" onSubmit={onSubmit}>
                <label>
                  {t('Name', 'Navn')}
                  <input name="name" type="text" required autoComplete="name" />
                </label>
                <label>
                  {t('Organisation', 'Organisasjon')}
                  <input name="organisation" type="text" required autoComplete="organization" />
                </label>
                <label>
                  {t('Email', 'E-post')}
                  <input name="email" type="email" required autoComplete="email" />
                </label>
                <label>
                  {t('Phone', 'Telefon')}
                  <input name="phone" type="tel" autoComplete="tel" />
                </label>
                <label>
                  {t('What should we show you?', 'Hva skal vi vise dere?')}
                  <select name="topic" defaultValue={asked}>
                    {topics.map((topic) => (
                      <option key={topic.id} value={topic.id}>
                        {t(...topic.label)}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {t('About the portfolio', 'Om porteføljen')}
                  <textarea name="message" rows="5" required />
                </label>
                <button className="button" type="submit">
                  {t('Book a demo', 'Book en demo')}
                </button>
              </form>
            )}
        </div>
      </section>
    </>
  )
}
