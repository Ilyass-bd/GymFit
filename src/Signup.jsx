import { useEffect, useRef, useState } from 'react'
import config from '../site.config.json'
import { checkRequest, classesOn, planPrice, slotId, whatsappUrl } from '../shared/request.js'
import { longDate } from './i18n.js'
import { dayName } from './Timetable.jsx'

const blank = { name: '', phone: '', message: '', womenOnly: false, website: '' }

export default function Signup({ t, lang, plan, choose, picked, pick }) {
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState([])
  const [state, setState] = useState('idle')
  const [sent, setSent] = useState(null)
  // Picking another class from the timetable brings the form back.
  useEffect(() => { if (picked.slot) setState((s) => (s === 'done' ? 'idle' : s)) }, [picked])
  const refs = { name: useRef(null), phone: useRef(null) }
  const set = (key, value) => { setForm({ ...form, [key]: value }); setErrors(errors.filter((e) => e !== key)) }

  async function send(event) {
    event.preventDefault()
    const found = checkRequest(config, { ...form, plan, slot: picked.slot }).errors ?? []
    setErrors(found)
    if (found.length) return refs[found[0]].current.focus()
    setState('sending')
    try {
      const reply = await fetch('/api/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, plan, slot: picked.slot }) })
      if (reply.status === 429) return setState('tooMany')
      if (!reply.ok) return setState('failed')
      setSent({ name: form.name.trim(), trial: (await reply.json()).trial })
      setForm(blank)
      pick('')
      setState('done')
    } catch { setState('failed') }
  }

  const field = (key, props) => (
    <label>
      {t[key]}
      <input ref={refs[key]} name={key} value={form[key]} onChange={(e) => set(key, e.target.value)} aria-invalid={errors.includes(key)} aria-describedby={errors.includes(key) ? `${key}-error` : undefined} {...props} />
      {errors.includes(key) && <span className="error" id={`${key}-error`}>{t[`${key}Error`]}</span>}
    </label>
  )

  return (
    <section id="join" aria-labelledby="join-title">
      <h2 id="join-title">{t.join}</h2>
      {state === 'done' ? (
        <div className="done" role="status">
          <p>
            {t.done} {sent.trial && t.booked.replace('{c}', `${config.classTypes[sent.trial.type].name[lang]}, ${longDate(sent.trial.date, lang)}, ${sent.trial.time}`)} {t.reply.replace('{d}', config.replyWithin[lang])}
          </p>
          <a className="button" href={whatsappUrl(config.whatsappNumber, t.quickText.replace('{s}', config.name).replace('{n}', sent.name))} target="_blank" rel="noreferrer">{t.quick}</a>
          <button className="again" onClick={() => setState('idle')}>{t.again}</button>
        </div>
      ) : (
        <form onSubmit={send} noValidate>
          <p>{t.joinLead}</p>
          {field('name', { autoComplete: 'name', maxLength: 60 })}
          {field('phone', { type: 'tel', autoComplete: 'tel', placeholder: t.phoneHint, dir: 'ltr' })}
          <label>{t.trialClass}
            <select name="slot" value={picked.slot} onChange={(e) => pick(e.target.value)}>
              <option value="">{t.noChoice}</option>
              {[1, 2, 3, 4, 5, 6, 7].flatMap((d) => classesOn(config, d).map((c) => <option key={slotId(d, c.time)} value={slotId(d, c.time)}>{dayName(d, lang, 'long')} {c.time}, {config.classTypes[c.type].name[lang]}{c.women ? `, ${t.women}` : ''}</option>))}
            </select>
          </label>
          <label>{t.plan}
            <select name="plan" value={plan} onChange={(e) => choose(e.target.value)}>
              {config.plans.map((p) => <option key={p.id} value={p.id}>{t.months[p.id]}, {planPrice(config, p.id).perMonth} {t.perMonth}</option>)}
            </select>
          </label>
          <label className="check"><input type="checkbox" checked={form.womenOnly} onChange={(e) => set('womenOnly', e.target.checked)} />{t.womenPref}</label>
          <label>{t.message}<textarea name="message" rows="3" maxLength="300" value={form.message} onChange={(e) => set('message', e.target.value)} /></label>
          {/* Hidden from people; robots fill it and are ignored. */}
          <input className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={form.website} onChange={(e) => set('website', e.target.value)} />
          {(state === 'failed' || state === 'tooMany') && (
            <p className="error" role="alert">{t[state]} {state === 'failed' && <a href={whatsappUrl(config.whatsappNumber, t.hello.replace('{s}', config.name))} target="_blank" rel="noreferrer">{t.whatsapp}</a>}</p>
          )}
          <button className="button" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
        </form>
      )}
    </section>
  )
}
