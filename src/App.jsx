import { useEffect, useState } from 'react'
import config from '../site.config.json'
import { whatsappUrl } from '../shared/request.js'
import { strings } from './i18n.js'
import { applyTheme, startsDark } from './theme.js'
import Barbell from './Barbell.jsx'
import Timetable from './Timetable.jsx'
import Signup from './Signup.jsx'
import Owner from './Owner.jsx'

// Short label on the button, full name for screen readers.
const languages = { fr: ['FR', 'Français'], en: ['EN', 'English'], ar: ['ع', 'العربية'] }
const read = (key) => { try { return localStorage.getItem(key) } catch { return null } }
const write = (key, value) => { try { localStorage.setItem(key, value) } catch { /* ignore */ } }
const firstLang = () => [read('gym-lang'), ...navigator.languages].map((c) => c?.slice(0, 2)).find((c) => strings[c]) ?? 'fr'

export default function App() {
  const [lang, setLang] = useState(firstLang)
  const [dark, setDark] = useState(startsDark)
  const [hash, setHash] = useState(location.hash)
  const [plan, setPlan] = useState('m3')
  const [picked, setPicked] = useState({ slot: '' })
  const [contactInView, setContactInView] = useState(true)
  const t = strings[lang]
  const pick = (slot) => setPicked({ slot })
  const book = (slot) => {
    pick(slot)
    requestAnimationFrame(() => {
      document.getElementById('join').scrollIntoView()
      document.querySelector('#join input[name="name"]')?.focus({ preventScroll: true })
    })
  }

  // The floating button would only cover content while other contact buttons are on screen.
  useEffect(() => {
    const seen = new Set()
    const watcher = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)
      setContactInView(seen.size > 0)
    })
    document.querySelectorAll('.first, #join, .links').forEach((part) => watcher.observe(part))
    return () => watcher.disconnect()
  }, [hash === '#/owner'])

  useEffect(() => {
    const follow = () => setHash(location.hash)
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = `${config.name}, ${config.tagline[lang]}`
  }, [lang])

  const tools = (
    <div className="tools">
      <div role="group" aria-label={t.language} className="languages">
        {Object.entries(languages).map(([code, [label, full]]) => <button key={code} lang={code} aria-label={full} title={full} aria-pressed={lang === code} onClick={() => { setLang(code); write('gym-lang', code) }}>{label}</button>)}
      </div>
      <button className="theme" aria-pressed={dark} aria-label={t.darkMode} title={t.darkMode} onClick={() => { applyTheme(!dark); setDark(!dark); write('gym-theme', dark ? 'light' : 'dark') }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" /></> : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />}
        </svg>
      </button>
    </div>
  )

  if (hash === '#/owner') return <Owner t={t} lang={lang} tools={tools} />

  const hours = (range) => <bdi dir="ltr">{range.join(' – ')}</bdi>
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="top">
        <span className="brand"><img src={`${import.meta.env.BASE_URL}${config.logo}`} alt="" width="34" height="34" /><span>{config.name}<small>{config.tagline[lang]}</small></span></span>
        {tools}
      </header>
      <main id="main" className="site" tabIndex={-1}>
        <Barbell t={t} lang={lang} plan={plan} choose={setPlan} />
        <Timetable t={t} lang={lang} book={book} />
        <img className="photo-band" src={`${import.meta.env.BASE_URL}photos/gym.webp`} alt="" width="1200" height="800" loading="lazy" />
        <section aria-labelledby="coaches-title">
          <h2 id="coaches-title">{t.coaches}</h2>
          <ul className="coaches">
            {config.coaches.map((c) => (
              <li key={c.id}><span aria-hidden="true" style={{ background: `var(--${c.tint})` }}>{c.name.slice(0, 2)}</span><div><h3>{c.name}</h3><p>{c.role[lang]}</p></div></li>
            ))}
          </ul>
          <p className="note">{t.sample}</p>
        </section>
        <Signup t={t} lang={lang} plan={plan} choose={setPlan} picked={picked} pick={pick} />
        <section aria-labelledby="visit-title">
          <h2 id="visit-title">{t.visit}</h2>
          <dl>
            <div><dt>{t.week}</dt><dd>{hours(config.hours.week)}</dd></div>
            <div><dt>{t.sunday}</dt><dd>{hours(config.hours.sunday)}</dd></div>
          </dl>
          <p>{config.address[lang]}</p>
          <p className="links">
            <a href={`tel:${config.phone.replaceAll(' ', '')}`}>{t.call}</a>
            <a href={whatsappUrl(config.whatsappNumber, t.hello.replace('{s}', config.name))} target="_blank" rel="noreferrer">{t.whatsapp}</a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.mapsQuery)}`} target="_blank" rel="noreferrer">{t.directions}</a>
          </p>
        </section>
      </main>
      <a className={contactInView ? 'float away' : 'float'} href={whatsappUrl(config.whatsappNumber, t.hello.replace('{s}', config.name))} target="_blank" rel="noreferrer" aria-label={t.whatsapp}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" /></svg>
      </a>
      <footer>{config.name}<a href="#/owner">{t.owner}</a></footer>
    </>
  )
}
