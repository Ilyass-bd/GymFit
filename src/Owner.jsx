import { useCallback, useEffect, useState } from 'react'
import config from '../site.config.json'
import { statuses, whatsappUrl } from '../shared/request.js'
import { locales, longDate } from './i18n.js'

const savedKey = () => { try { return sessionStorage.getItem('gym-key') ?? '' } catch { return '' } }

function Bars({ title, rows }) {
  const top = Math.max(1, ...rows.map((r) => r.value))
  return (
    <div className="card">
      <h3>{title}</h3>
      <ul className="bars">
        {rows.map((r) => <li key={r.label}><span>{r.label}</span><i style={{ inlineSize: `${(r.value / top) * 100}%`, background: r.colour }} /><b>{r.value}</b></li>)}
      </ul>
    </div>
  )
}

export default function Owner({ t, lang, tools }) {
  const [key, setKey] = useState(savedKey)
  const [typed, setTyped] = useState('')
  const [list, setList] = useState(null)
  const [error, setError] = useState('')
  const [view, setView] = useState('requests')
  const [filter, setFilter] = useState('all')

  const api = useCallback((path, options) => fetch(`/api/owner/${path}`, { ...options, headers: { Authorization: `Bearer ${key}` } }), [key])

  const load = useCallback(async () => {
    if (!key) return
    try {
      const reply = await api('requests')
      if (reply.status === 401) { setKey(''); setError(t.wrong); return }
      if (!reply.ok) throw new Error()
      setList(await reply.json())
      setError('')
      try { sessionStorage.setItem('gym-key', key) } catch { /* ignore */ }
    } catch { setError(t.loadError) }
  }, [api, key, t])

  // New requests appear without reloading the page.
  useEffect(() => { load(); const timer = setInterval(load, 20000); return () => clearInterval(timer) }, [load])

  function signOut() {
    try { sessionStorage.removeItem('gym-key') } catch { /* ignore */ }
    setKey(''); setList(null); setTyped('')
  }

  async function change(entry, options) {
    try {
      const reply = await api(`requests/${entry.id}`, options)
      if (!reply.ok) throw new Error()
    } catch { setError(t.loadError) }
    load()
  }

  if (!key) return (
    <main className="signin">
      <h1>{t.owner}</h1>
      <form onSubmit={(e) => { e.preventDefault(); setError(''); setKey(typed) }}>
        <label>{t.password}<input type="password" autoComplete="current-password" value={typed} onChange={(e) => setTyped(e.target.value)} required /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="button">{t.signIn}</button>
      </form>
      <p><a href="#">{t.back}</a></p>
      {tools}
    </main>
  )

  const date = new Intl.DateTimeFormat(locales[lang], { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Casablanca' })
  const dayOf = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Casablanca' }).format(ms)
  const shortDay = new Intl.DateTimeFormat(locales[lang], { weekday: 'short', timeZone: 'Africa/Casablanca' })
  const all = list ?? []
  const shown = all.filter((r) => filter === 'all' || r.status === filter)
  const count = (s) => all.filter((r) => r.status === s).length

  return (
    <div className="dashboard">
      <aside>
        <strong className="brand">{config.name}</strong>
        <nav>
          {['requests', 'overview'].map((v) => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{t[v]}{v === 'requests' && count('new') > 0 && <em>{count('new')}</em>}</button>)}
          <a href="#">{t.back}</a>
          <button onClick={signOut}>{t.signOut}</button>
        </nav>
        {tools}
      </aside>
      <main>
        <h1>{t[view]}</h1>
        {error && <p className="error" role="alert">{error} <button onClick={load}>{t.retry}</button></p>}
        {!list && !error && <p role="status">{t.loading}</p>}
        {list && view === 'requests' && <>
          <div className="days" role="group" aria-label={t.statusLabel}>
            {['all', ...statuses].map((s) => <button key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>{s === 'all' ? t.all : t.status[s]} ({s === 'all' ? all.length : count(s)})</button>)}
          </div>
          {!shown.length && <p>{t.empty}</p>}
          <ul className="requests">
            {shown.map((r) => (
              <li key={r.id} className="card">
                <div>
                  <h3>{r.name}</h3>
                  <p>{date.format(r.createdAt)}</p>
                  {r.trial && <p><strong>{t.trialLabel}: {config.classTypes[r.trial.type]?.name[lang]}, {longDate(r.trial.date, lang)}, {r.trial.time}</strong></p>}
                  <p>{t.months[r.plan]}{r.womenOnly && <>, {t.womenPref}</>}</p>
                  {r.message && <blockquote dir="auto">{r.message}</blockquote>}
                </div>
                <div className="actions">
                  <a href={`tel:${r.phone}`} dir="ltr">{r.phone}</a>
                  <a href={whatsappUrl(`212${r.phone.slice(1)}`, '')} target="_blank" rel="noreferrer">{t.whatsapp}</a>
                  <select aria-label={`${t.statusLabel}: ${r.name}`} value={r.status} onChange={(e) => change(r, { method: 'PATCH', body: JSON.stringify({ status: e.target.value }) })}>
                    {statuses.map((s) => <option key={s} value={s}>{t.status[s]}</option>)}
                  </select>
                  <button onClick={() => window.confirm(t.confirmRemove.replace('{n}', r.name)) && change(r, { method: 'DELETE' })}>{t.remove}</button>
                </div>
              </li>
            ))}
          </ul>
        </>}
        {list && view === 'overview' && <>
          <ul className="figures">
            {statuses.map((s) => <li key={s} className="card"><b>{count(s)}</b>{t.status[s]}</li>)}
          </ul>
          <Bars title={t.byPlan} rows={config.plans.map((p) => ({ label: t.months[p.id], value: all.filter((r) => r.plan === p.id).length, colour: `var(--${p.plates.at(-1)})` }))} />
          <Bars title={t.lastDays} rows={[6, 5, 4, 3, 2, 1, 0].map((ago) => { const at = Date.now() - ago * 864e5; return { label: shortDay.format(at), value: all.filter((r) => dayOf(r.createdAt) === dayOf(at)).length, colour: 'var(--blue)' } })} />
        </>}
      </main>
    </div>
  )
}
