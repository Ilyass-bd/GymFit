import config from '../site.config.json'
import { planPrice } from '../shared/request.js'

const heights = { red: 150, blue: 128, yellow: 104 }

/** The signature of the site: the longer the plan, the more plates on the bar. */
export default function Barbell({ t, lang, plan, choose }) {
  const price = planPrice(config, plan)
  const plates = price.plates.map((colour) => <span key={colour} className="plate" style={{ height: heights[colour], background: `var(--${colour})` }} />)
  return (
    <section className="hero">
      <h1>{t.title}<span>{t.titleThin}</span></h1>
      <div className="first">
        <p><strong>{t.free}</strong></p>
        <a className="button" href="#join">{t.trial}</a>
        <p className="under">{t.womenShort.replace('{a}', config.womenHours[0]).replace('{b}', config.womenHours[1])} <a href={`tel:${config.phone.replaceAll(' ', '')}`}>{t.call}</a></p>
      </div>
      <fieldset>
        <legend>{t.howLong}</legend>
        {config.plans.map((p) => (
          <label key={p.id}><input type="radio" name="length" checked={plan === p.id} onChange={() => choose(p.id)} /><span>{t.months[p.id]}</span></label>
        ))}
      </fieldset>
      {/* The bar is decoration: the plan card says the same thing in words. */}
      <div className="bar" aria-hidden="true" dir="ltr">
        <div>{[...plates].reverse()}</div><i /><div>{plates}</div>
      </div>
      <div className="plan" style={{ '--tint': `var(--${price.plates.at(-1)})` }} aria-live="polite">
        <p className="price"><b><bdi>{price.perMonth}</bdi></b> {t.perMonth}</p>
        {price.months > 1 && <p><strong>{t.total.replace('{p}', price.price)}</strong><br />{t.saved.replace('{p}', price.saved)}</p>}
        <ul>{config.includes[lang].map((item) => <li key={item}>{item}</li>)}</ul>
        <p>{t.noFee}</p>
        <a className="button" href="#join">{t.trial}</a>
      </div>
    </section>
  )
}
