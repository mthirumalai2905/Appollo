import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n'
import ArrowLink from './ArrowLink'

// The screen stays in view while the steps scroll past it.
export default function Story() {
  const { t, data } = useLanguage()
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const points = (slug) => data.modules.find((item) => item.slug === slug).points.slice(0, 3)

  const steps = [
    {
      image: '/images/fdvu-properties.jpg',
      title: t('Find the building', 'Finn bygget'),
      text: t(
        'Every property is in one list, with its drawings, installations and agreements behind it.',
        'Alle eiendommene ligger i én liste, med tegninger, installasjoner og avtaler samlet bak hver av dem.',
      ),
      slug: 'property-register',
      link: t('Property register', 'Eiendomsoversikt'),
    },
    {
      image: '/images/fdvu-annual-wheel.jpg',
      title: t('Know what is due', 'Vit hva som skal gjøres'),
      text: t(
        'The annual wheel shows every recurring inspection, who is responsible, and the rule behind it.',
        'Årshjulet viser alle faste kontroller, hvem som har ansvaret, og hvilken regel som ligger bak.',
      ),
      slug: 'routines',
      link: t('Inspections and annual wheel', 'Kontroller og årshjul'),
    },
    {
      image: '/images/fdvu-drawing.jpg',
      title: t('Mark what you find', 'Marker det du finner'),
      text: t(
        'Put the mark on the floor plan, and turn it into a deviation, an action or a claim.',
        'Sett merket på plantegningen, og gjør det om til et avvik, et tiltak eller en reklamasjon.',
      ),
      slug: 'deviations',
      link: t('Deviations and work orders', 'Avvik og arbeidsordrer'),
    },
    {
      image: '/images/fdvu-sensors.jpg',
      title: t('Let the building report', 'La bygget si fra'),
      text: t(
        'Connected sensors show temperature, water leaks, and open doors and windows.',
        'Tilkoblede sensorer viser temperatur, vannlekkasjer, og åpne dører og vinduer.',
      ),
      slug: 'digital-twin',
      link: t('Digital twin', 'Digital tvilling'),
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.step))
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    ref.current.querySelectorAll('[data-step]').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="story-scroll" ref={ref}>
      <div className="story-scroll__stage" aria-hidden="true">
        <img className="story-scroll__backdrop" src="/images/day-above.jpg" alt="" />
        {steps.map((step, index) => (
          <img
            key={step.slug}
            className={`story-scroll__screen${index === active ? ' is-active' : ''}`}
            src={step.image}
            alt=""
          />
        ))}
      </div>
      <ol className="story-scroll__steps">
        {steps.map((step, index) => (
          <li key={step.slug} data-step={index} className={index === active ? 'is-active' : undefined}>
            <img className="story-scroll__inline" src={step.image} alt="" />
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <ul>
              {points(step.slug).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ArrowLink to={`/products/fdvu/${step.slug}`}>{step.link}</ArrowLink>
          </li>
        ))}
      </ol>
    </div>
  )
}
