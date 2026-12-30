import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n'
import LightBuilding from './LightBuilding'

// A scripted example. Each step has the answer, the light it gives, and what the visitor can say next.
const steps = {
  today: {
    ask: ['What needs attention today?', 'Hva bør jeg se på i dag?'],
    state: 'found',
    answer: [
      'One thing cannot wait. The fire door on the 2nd floor of Building 4 failed its inspection this morning. Two other inspections are due by Friday.',
      'Én ting kan ikke vente. Branndøren i 2. etasje i Bygg 4 besto ikke kontrollen i morges. To andre kontroller forfaller innen fredag.',
    ],
    next: ['fix'],
  },
  fix: {
    ask: ['Get the fire door fixed', 'Få branndøren reparert'],
    state: 'needs-you',
    answer: [
      'The work order is ready, with the inspection photos attached. Shall I send it to your door supplier?',
      'Arbeidsordren er klar, med bildene fra kontrollen vedlagt. Skal jeg sende den til dørleverandøren?',
    ],
    next: ['send', 'review'],
  },
  review: {
    ask: ['Let me read it first', 'La meg lese den først'],
    state: 'needs-you',
    answer: [
      'Fire door, 2nd floor, Building 4. The door does not close fully. Repair or replace the closer, then test. Priority: high. Shall I send it?',
      'Branndør, 2. etasje, Bygg 4. Døren lukker ikke helt. Reparer eller bytt dørlukkeren, og test etterpå. Prioritet: høy. Skal jeg sende den?',
    ],
    next: ['send'],
  },
  send: {
    ask: ['Send it', 'Send den'],
    state: 'done',
    answer: [
      'Sent, and logged on the building. I will tell you when they confirm a date.',
      'Sendt, og loggført på bygget. Jeg sier fra når de bekrefter en dato.',
    ],
  },
  sprinkler: {
    ask: ['When was the sprinkler system last checked?', 'Når ble sprinkleranlegget sist kontrollert?'],
    state: 'here',
    answer: [
      'On 14 October, with no deviations. The report is in the document archive, and the next inspection is in the annual wheel for October.',
      '14. oktober, uten avvik. Rapporten ligger i dokumentarkivet, og neste kontroll står i årshjulet for oktober.',
    ],
  },
  heat: {
    ask: ['Is something wrong in the server room?', 'Er det noe galt i serverrommet?'],
    state: 'needs-you',
    answer: [
      'It has been 4 degrees warmer than normal since Monday. I have prepared a deviation for the operations team. Shall I register it?',
      'Det har vært 4 grader varmere enn normalt siden mandag. Jeg har forberedt et avvik til driftsteamet. Skal jeg registrere det?',
    ],
    next: ['register'],
  },
  register: {
    ask: ['Register it', 'Registrer det'],
    state: 'done',
    answer: [
      'Registered. The operations team can see it in AirApp.',
      'Registrert. Driftsteamet kan se det i AirApp.',
    ],
  },
}
const openers = ['today', 'sprinkler', 'heat']
const status = {
  here: ['Ready', 'Klar'],
  thinking: ['Thinking', 'Tenker'],
  found: ['Found something', 'Fant noe'],
  'needs-you': ['Needs your decision', 'Trenger din avgjørelse'],
  done: ['Done', 'Ferdig'],
}

export default function AstridDemo() {
  const { t } = useLanguage()
  const [path, setPath] = useState([])
  const [thinking, setThinking] = useState(false)
  const logRef = useRef(null)

  const last = steps[path[path.length - 1]]
  const state = thinking ? 'thinking' : last ? last.state : 'here'
  const choices = thinking ? [] : last ? last.next || [] : openers

  useEffect(() => {
    if (!thinking) return undefined
    const timer = setTimeout(() => setThinking(false), 1900)
    return () => clearTimeout(timer)
  }, [thinking, path])

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [path, thinking])

  function say(key) {
    setPath((current) => [...current, key])
    setThinking(true)
  }

  return (
    <div className="astrid-demo">
      <figure className="astrid-demo__building">
        <LightBuilding
          state={state}
          label={t('Astrid, shown as a building lit from inside', 'Astrid, vist som et bygg med lys innenfra')}
        />
        <figcaption>{t(...status[state])}</figcaption>
      </figure>
      <div className="astrid-chat">
        <div className="astrid-chat__log" ref={logRef} data-lenis-prevent aria-live="polite">
          {path.length === 0 && (
            <p className="astrid-chat__hello">
              {t('Hi. What would you like to know about your buildings?', 'Hei. Hva vil du vite om byggene dine?')}
            </p>
          )}
          {path.map((key, index) => (
            <div className="astrid-chat__turn" key={`${key}-${index}`}>
              <p className="astrid-chat__you">{t(...steps[key].ask)}</p>
              {(index < path.length - 1 || !thinking) && (
                <p className="astrid-chat__astrid">{t(...steps[key].answer)}</p>
              )}
            </div>
          ))}
        </div>
        <div className="astrid-chat__choices">
          {choices.map((key) => (
            <button type="button" key={key} onClick={() => say(key)}>
              {t(...steps[key].ask)}
            </button>
          ))}
          {!thinking && path.length > 0 && choices.length === 0 && (
            <button type="button" onClick={() => setPath([])}>
              {t('Ask something else', 'Spør om noe annet')}
            </button>
          )}
        </div>
        <p className="astrid-chat__note">
          {t('Example conversation with made-up data.', 'Eksempelsamtale med oppdiktede data.')}
        </p>
      </div>
    </div>
  )
}
