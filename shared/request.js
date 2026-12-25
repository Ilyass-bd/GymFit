// Rules used by both the page and the server.
export const statuses = ['new', 'contacted', 'joined', 'declined']

/** What one month costs on a plan, and what is saved compared with paying month by month. */
export function planPrice(config, id) {
  const plan = config.plans.find((p) => p.id === id)
  const monthly = config.plans.find((p) => p.months === 1).price
  return { ...plan, perMonth: Math.round(plan.price / plan.months), saved: monthly * plan.months - plan.price }
}

/** Moroccan mobile or landline, written 06…, +212 6… or 00212 6…; returns 0XXXXXXXXX or null. */
export function cleanPhone(value) {
  const digits = String(value ?? '').replace(/[\s.()-]/g, '').replace(/^(\+|00)212/, '0')
  return /^0[5-7]\d{8}$/.test(digits) ? digits : null
}

/** A class is picked as "day time", for example "2 18:00". */
export const slotId = (day, time) => `${day} ${time}`

export function findSlot(config, slot) {
  const [day, time] = String(slot).split(' ')
  const found = classesOn(config, Number(day)).find((c) => c.time === time)
  return found && { day: Number(day), time, type: found.type }
}

/** The date (YYYY-MM-DD, Moroccan time) of the next class on that weekday. A class already started counts for next week. */
export function nextClassDate(day, time, now) {
  const zone = 'Africa/Casablanca'
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: zone }).format(now)
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now)
  const date = new Date(`${today}T12:00:00Z`)
  let ahead = (day - (date.getUTCDay() || 7) + 7) % 7
  if (ahead === 0 && time <= clock) ahead = 7
  date.setUTCDate(date.getUTCDate() + ahead)
  return date.toISOString().slice(0, 10)
}

/** A registration request: { request } when it is complete, otherwise { errors: [field] }. */
export function checkRequest(config, body, now = Date.now()) {
  const name = String(body?.name ?? '').trim().slice(0, 60)
  const phone = cleanPhone(body?.phone)
  const plan = config.plans.some((p) => p.id === body?.plan) ? body.plan : null
  const slot = body?.slot ? findSlot(config, body.slot) : null
  const errors = [!name && 'name', !phone && 'phone', !plan && 'plan', body?.slot && !slot && 'slot'].filter(Boolean)
  if (errors.length) return { errors }
  const trial = slot && { time: slot.time, type: slot.type, date: nextClassDate(slot.day, slot.time, now) }
  return { request: { name, phone, plan, trial, womenOnly: body.womenOnly === true, message: String(body.message ?? '').trim().slice(0, 300) } }
}

/** Classes of one weekday (1 Monday to 7 Sunday), earliest first. */
export const classesOn = (config, day, womenOnly = false) =>
  config.classes.filter((c) => c.days.includes(day) && (!womenOnly || c.women)).sort((a, b) => a.time.localeCompare(b.time))

export const whatsappUrl = (number, text) => `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
