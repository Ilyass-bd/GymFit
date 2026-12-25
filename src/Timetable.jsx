import { useState } from 'react'
import config from '../site.config.json'
import { classesOn, slotId } from '../shared/request.js'
import { locales } from './i18n.js'

/** 1 January 2024 was a Monday, so day 1 to 7 gives each weekday its name. */
export const dayName = (day, lang, width) => new Intl.DateTimeFormat(locales[lang], { weekday: width, timeZone: 'UTC' }).format(Date.UTC(2024, 0, day, 12))

export default function Timetable({ t, lang, book }) {
  const [day, setDay] = useState(() => new Date().getDay() || 7)
  const [women, setWomen] = useState(false)
  const classes = classesOn(config, day, women)
  return (
    <section id="timetable" aria-labelledby="timetable-title">
      <h2 id="timetable-title">{t.timetable}</h2>
      <p className="banner">{t.womenBanner.replace('{a}', config.womenHours[0]).replace('{b}', config.womenHours[1])}</p>
      <div className="days week" role="group">
        {[1, 2, 3, 4, 5, 6, 7].map((d) => (
          <button key={d} aria-pressed={d === day} aria-label={dayName(d, lang, 'long')} onClick={() => setDay(d)}>{dayName(d, lang, lang === 'ar' ? 'long' : 'short')}</button>
        ))}
      </div>
      <label className="check"><input type="checkbox" checked={women} onChange={(e) => setWomen(e.target.checked)} />{t.womenOnly}</label>
      <ul className="classes" aria-live="polite">
        {classes.map((c) => (
          <li key={c.time + c.type}>
            <time>{c.time}</time>
            <div style={{ '--tint': `var(--${config.classTypes[c.type].tint})` }}>
              <h3>{config.classTypes[c.type].name[lang]} {c.women && <em>{t.women}</em>}</h3>
              <p>{config.coaches.find((k) => k.id === c.coach).name}, {t.min.replace('{n}', c.minutes)}</p>
              <button onClick={() => book(slotId(day, c.time))} aria-label={`${t.try}: ${config.classTypes[c.type].name[lang]}, ${dayName(day, lang, 'long')} ${c.time}`}>{t.try}</button>
            </div>
          </li>
        ))}
      </ul>
      {!classes.length && <p>{t.noClass}</p>}
    </section>
  )
}
