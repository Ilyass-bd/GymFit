// Runs the server against a real SQLite database in memory, shaped like Cloudflare D1.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { handle } from './index.js'
import config from '../site.config.json' with { type: 'json' }
import { classesOn, cleanPhone, nextClassDate, planPrice, slotId } from '../shared/request.js'

function env() {
  const db = new DatabaseSync(':memory:')
  db.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'))
  const prepare = (sql) => {
    let values = []
    const statement = {
      bind: (...v) => { values = v; return statement },
      first: async () => db.prepare(sql).get(...values) ?? null,
      all: async () => ({ results: db.prepare(sql).all(...values) }),
      run: async () => db.prepare(sql).run(...values),
    }
    return statement
  }
  return { DB: { prepare }, OWNER_KEY: 'test-only-key' }
}

const noon = Date.parse('2026-12-23T12:00:00Z')
const call = (e, method, path, body, key, now = noon) => handle(new Request(`http://test${path}`, {
  method, body: body && JSON.stringify(body), headers: key ? { Authorization: `Bearer ${key}` } : {},
}), e, now)
const entry = { name: 'Test', phone: '+212 6 00 00 00 00', plan: 'm3', womenOnly: true }
const list = async (e) => (await call(e, 'GET', '/api/owner/requests', null, 'test-only-key')).json()

test('a request reaches the owner, who can follow it up and delete it', async () => {
  const e = env()
  assert.equal((await call(e, 'POST', '/api/requests', entry)).status, 201)
  const [saved] = await list(e)
  assert.deepEqual([saved.phone, saved.plan, saved.status, saved.womenOnly], ['0600000000', 'm3', 'new', true])
  assert.equal((await call(e, 'PATCH', `/api/owner/requests/${saved.id}`, { status: 'joined' }, 'test-only-key')).status, 200)
  assert.equal((await list(e))[0].status, 'joined')
  await call(e, 'DELETE', `/api/owner/requests/${saved.id}`, null, 'test-only-key')
  assert.deepEqual(await list(e), [])
})

test('only the owner reads requests', async () => {
  const e = env()
  assert.equal((await call(e, 'GET', '/api/owner/requests')).status, 401)
  assert.equal((await call(e, 'GET', '/api/owner/requests', null, 'wrong')).status, 401)
  assert.equal((await call({ DB: e.DB }, 'GET', '/api/owner/requests', null, '')).status, 401)
})

test('bad or repeated requests are refused, robots are ignored', async () => {
  const e = env()
  const bad = await call(e, 'POST', '/api/requests', { name: ' ', phone: '123', plan: 'x' })
  assert.deepEqual((await bad.json()).fields, ['name', 'phone', 'plan'])
  await call(e, 'POST', '/api/requests', { ...entry, website: 'spam' })
  assert.equal((await list(e)).length, 0)
  for (let i = 0; i < 3; i++) await call(e, 'POST', '/api/requests', entry)
  assert.equal((await call(e, 'POST', '/api/requests', entry)).status, 429)
})

test('plans, phone numbers and the timetable', () => {
  assert.deepEqual([planPrice(config, 'm12').perMonth, planPrice(config, 'm12').saved], [220, 960])
  assert.equal(cleanPhone('00212 7-12.34 56 78'), '0712345678')
  assert.equal(cleanPhone('12345'), null)
  assert.ok(classesOn(config, 1, true).every((c) => c.women))
  for (let day = 1; day <= 7; day++) assert.ok(classesOn(config, day).length, `day ${day}`)
  for (const c of config.classes) assert.ok(config.classTypes[c.type] && config.coaches.some((k) => k.id === c.coach))
})

test('a trial can be booked on a real class only, on its next date', async () => {
  const e = env()
  // noon is Wednesday 23 December 2026, 13:00 in Morocco.
  assert.equal(nextClassDate(3, '19:15', noon), '2026-12-23')
  assert.equal(nextClassDate(3, '07:00', noon), '2026-12-30')
  assert.equal(nextClassDate(1, '07:00', noon), '2026-12-28')
  const reply = await call(e, 'POST', '/api/requests', { ...entry, slot: '3 19:15' })
  assert.deepEqual((await reply.json()).trial, { time: '19:15', type: 'boxing', date: '2026-12-23' })
  assert.equal((await list(e))[0].trial.date, '2026-12-23')
  assert.deepEqual((await (await call(e, 'POST', '/api/requests', { ...entry, slot: '3 04:00' })).json()).fields, ['slot'])
  for (let day = 1; day <= 7; day++) {
    const slots = classesOn(config, day).map((c) => slotId(day, c.time))
    assert.equal(new Set(slots).size, slots.length, `two classes at once on day ${day}`)
  }
})
