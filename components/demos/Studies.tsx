'use client'
import { useState } from 'react'
import { Print } from '../Prints'
import { Note, Options } from './Tools'
import { Player } from './Projects'

export function Reader() {
  const [large, toggle] = useState(false),
    [chapter, pick] = useState('Listening')
  const texts: Record<string, string> = {
    Listening:
      'Before the first hymn, there is a moment to listen. Who arrived early? Who is missing from their usual seat? Care often begins with noticing.',
    Hospitality:
      'Leave a space at the table for the visitor. A small welcome, offered without hurry, can change the way a person remembers a place.',
    Rest: 'The road home is quiet after a long day. Make room for that quiet, as carefully as you made room for every other appointment.',
  }
  return (
    <div className="reader">
      <div>
        <span className="micro">Reflections · Sample text</span>
        <Options label="Contents" items={Object.keys(texts)} value={chapter} onChange={pick} />
        <button aria-pressed={large} className="text-link" onClick={() => toggle(!large)}>
          {large ? 'Normal text' : 'Larger text'}
        </button>
      </div>
      <article>
        <h3>{chapter}</h3>
        <p style={{ fontSize: large ? '1.75rem' : '1.35rem' }}>{texts[chapter]}</p>
        <Note detail="Chapter and type size are independent. Changing one keeps the other intact.">
          The Complete Clergyman · Reading study
        </Note>
      </article>
    </div>
  )
}
const entries = [
  ['Opening cash', 120000],
  ['Transport', -16000],
  ['Receipt', 45000],
  ['Stationery', -8000],
] as const
export function Finance() {
  const [kind, pick] = useState('All')
  const rows = entries.filter(([, n]) => kind === 'All' || (kind === 'In' ? n > 0 : n < 0))
  return (
    <div className="finance">
      <span className="micro">Tydy · Sample cashbook</span>
      <h3>UGX {rows.reduce((s, [, n]) => s + n, 0).toLocaleString('en-UG')}</h3>
      <Options label="Entries" items={['All', 'In', 'Out']} value={kind} onChange={pick} />
      {rows.map(([s, n]) => (
        <div key={s} className="tools">
          {s}
          <b>{n.toLocaleString('en-UG')}</b>
        </div>
      ))}
      <Note detail="Opening cash + receipts − expenses = UGX 141,000. A filter totals just the visible rows.">
        {kind === 'All' ? 'Closing balance' : 'Filtered subtotal'} · Illustrative amounts in UGX
      </Note>
    </div>
  )
}
export function Ministry() {
  const [programme, pick] = useState('Sunday · 9 am')
  return (
    <div className="ministry">
      <div>
        <span className="micro">Example programme · EAT</span>
        <h3>Join a gathering</h3>
        <Options
          label="Gathering"
          items={['Sunday · 9 am', 'Friday · 6 pm']}
          value={programme}
          onChange={pick}
        />
        <Note detail="Each programme links an East Africa Time slot to its own player and preview artwork.">
          Select a time to preview the illustrated broadcast.
        </Note>
      </div>
      <Player
        key={programme}
        title={programme.startsWith('Sunday') ? 'Sunday service' : 'Evening worship'}
        scene={programme.startsWith('Sunday') ? 1 : 2}
      />
    </div>
  )
}
export function Gallery() {
  const art = ['Crossing', 'Still water', 'Heat']
  const [current, select] = useState(art[0])
  return (
    <div className="gallery">
      <Print index={art.indexOf(current)} />
      <div>
        <span className="micro">EAVA · Digital print studies</span>
        <h3>{current}</h3>
        <Options label="Print" items={art} value={current} onChange={select} />
        <Note detail="Each illustration uses a separate palette and a shared 3:2 viewbox. Layered silhouettes hold their edges at print sizes.">
          {
            [
              'Violet and apricot · Lines cross beneath the sun.',
              'Teal and sand · Stillness on the lake.',
              'Crimson and mango · Heat over the hills.',
            ][art.indexOf(current)]
          }
        </Note>
      </div>
    </div>
  )
}
