import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mixer, quiet, isLive, payment, requests, switcher, firstShot, statement, unpaid } from '../lib/state'
import { validate, formatBrief } from '../lib/enquiry'
import type { Brief } from '../lib/models'
import { provider } from '../lib/provider'
import { patterns } from '../lib/sound'
import sitemap from '../app/sitemap'
test('mixer keeps the console up when the encoder fails', () => {
  const high = mixer(quiet, 110)
  assert.equal(high.level, 100)
  assert.equal(high.sound, false)
  const outage = mixer(high, 'encoder')
  assert.equal(isLive(outage), false)
  assert.equal(isLive(mixer(outage, 'encoder')), true)
  assert.equal(isLive(mixer(high, 'switch')), false)
})
test('failed attempts never grant access and duplicate callbacks are idempotent', () => {
  const failed = payment(payment(unpaid, 'start'), 'fail')
  assert.equal(payment(failed, 'confirm').entitlements, 0)
  const paid = payment(payment(failed, 'start'), 'confirm')
  assert.equal(paid.entitlements, 1)
  assert.deepEqual(payment(payment(paid, 'confirm'), 'confirm'), {
    status: 'paid',
    entitlements: 1,
    duplicates: 2,
  })
  assert.deepEqual(payment(paid, 'reset'), unpaid)
})
test('the request queue starts empty and acknowledges only the chosen track', () => {
  const one = requests([], { action: 'send', song: 'Blue Taxi' })
  const two = requests(one, { action: 'send', song: 'Night Drive' })
  assert.deepEqual(
    requests(two, { action: 'accept', song: 'Blue Taxi' }).map((x) => x.accepted),
    [true, false],
  )
  assert.equal(requests(two, { action: 'send', song: 'Blue Taxi' }).length, 2)
})
test('the lower third is private until cut', () => {
  const next = switcher(firstShot, { caption: 'Opening' })
  assert.equal(next.programme, firstShot.programme)
  const out = switcher(next, 'cut')
  assert.equal(out.programme.caption, 'Opening')
  assert.deepEqual(out.preview, next.programme)
})
test('the weekly statement distinguishes missing and zero, including costs', () => {
  assert.equal(statement('Boda').balance, 78000)
  assert.equal(statement('Boda', 3).missing, false)
  assert.equal(statement('Boda', 6).missing, true)
  assert.equal(statement('Car', 1).balance, 46000)
  assert.equal(statement('Car', 5).balance, -9000)
  assert.equal(statement('Car').balance, 317000)
})
test('audio shares a sixteen-step pattern length', () =>
  assert.deepEqual(
    patterns.map((p) => p.length),
    [16, 16, 16, 16],
  ))
const brief: Brief = {
  name: 'Test',
  method: 'Email',
  contact: 'demo@example.org',
  service: 'online-radio',
  option: 'Studio mixer',
  timing: '',
  budget: '',
  description: 'A new radio stream.',
}
test('enquiries validate the chosen contact and reject unrelated setup details', () => {
  assert.deepEqual(validate(brief, ['online-radio']), {})
  assert.ok(validate({ ...brief, method: 'Phone' }, ['online-radio']).contact)
  assert.ok(validate({ ...brief, option: 'Car' }, ['online-radio']).option)
  assert.ok(validate({ ...brief, description: ' ' }, ['online-radio']).description)
  assert.equal(
    validate({ ...brief, method: 'WhatsApp', contact: '+256 700 000 000' }, ['online-radio']).contact,
    undefined,
  )
  assert.ok(formatBrief(brief, 'Broadcast').includes('Studio mixer'))
})
test('test gateway loads, fails and retries without submission', async () => {
  const loading = provider.enquiries.preview(brief, 'failure')
  assert.ok(loading instanceof Promise)
  assert.equal((await loading).ok, false)
  assert.equal((await provider.enquiries.preview(brief)).ok, true)
})
test('the public catalogue resolves all relationships and 25 unique sitemap URLs', async () => {
  const c = provider.content
  const [services, projects, groups, urls] = await Promise.all([
    c.services(),
    c.projects(),
    c.disciplines(),
    sitemap(),
  ])
  assert.equal(groups.length, 6)
  assert.equal(services.length, 13)
  assert.equal(projects.length, 7)
  assert.equal(await c.project('unpublished'), undefined)
  assert.equal(await c.service('unpublished'), undefined)
  assert.equal(new Set(urls.map((x) => x.url)).size, 25)
  for (const s of services) {
    assert.ok(groups.some((d) => d.id === s.discipline))
    assert.ok(urls.some((x) => x.url.endsWith('/services/' + s.slug)))
  }
  for (const p of projects) {
    assert.ok(p.services.length)
    assert.ok(urls.some((x) => x.url.endsWith('/work/' + p.slug)))
    for (const id of p.services) assert.ok(await c.service(id))
  }
})
