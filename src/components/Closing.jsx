import { email, phone, phoneHref } from '../data'
import { useLanguage } from '../i18n'
import ArrowLink from './ArrowLink'

export default function Closing({ topic }) {
  const { t } = useLanguage()
  return (
    <section className="closing" data-theme="dark">
      <div className="container">
        <h2>{t('See it with your own buildings in mind', 'Se det med deres egne bygg i tankene')}</h2>
        <div>
          <p>
            {t(
              'Tell us about the portfolio. We show you the parts that fit, and leave out the rest.',
              'Fortell oss om porteføljen. Vi viser dere delene som passer, og hopper over resten.',
            )}
          </p>
          <ArrowLink to={topic ? `/contact?topic=${topic}` : '/contact'} solid>
            {t('Book a demo', 'Book en demo')}
          </ArrowLink>
          <p className="closing__direct">
            <a href={`mailto:${email}`}>{email}</a>
            <a href={phoneHref}>{phone}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
