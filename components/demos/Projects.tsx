'use client'
import { useReducer, useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Check, Pause, Play, Radio, LockKeyhole, RotateCcw, Headphones, Bike, CarFront } from 'lucide-react'
import { days, payment, requests, statement, unpaid, type Vehicle } from '@/lib/state'
import { Note, Options } from './Tools'
import { Scene } from '../Scene'

export function Player({ scene = 0, title = 'Night drive' }: { scene?: number; title?: string }) {
  const [playing, setPlaying] = useState(true)
  const [time, seek] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!playing) return
    let id: ReturnType<typeof setInterval> | undefined
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(id)
      if (entry.isIntersecting) id = setInterval(() => seek((t) => (t + 1) % 60), 1000)
    })
    observer.observe(root.current!)
    return () => {
      clearInterval(id)
      observer.disconnect()
    }
  }, [playing])
  return (
    <div className="screen" ref={root} data-playing={playing}>
      <Scene variant={scene} />
      <b>{title}</b>
      <div className="transport">
        <button aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause /> : <Play />}
        </button>
        <input
          aria-label="Playback position"
          type="range"
          value={time}
          max="59"
          onChange={(e) => seek(+e.target.value)}
        />
        <span>0:{String(time).padStart(2, '0')}</span>
      </div>
    </div>
  )
}
export function PaymentDemo({ compact = false }: { compact?: boolean }) {
  const [state, act] = useReducer(payment, unpaid)
  const [fail, setFail] = useState(false)
  const { status } = state
  useEffect(() => {
    if (status !== 'pending') return
    const timer = setTimeout(() => act(fail ? 'fail' : 'confirm'), 1000)
    return () => clearTimeout(timer)
  }, [status, fail])
  return (
    <div className="payment">
      <div className="cinema">
        {status === 'paid' ? (
          <Player />
        ) : (
          <>
            <Scene />
            <div className="film-title">
              <span className="micro">
                <LockKeyhole size={17} /> Short film · 01:00
              </span>
              <strong>
                Night
                <br />
                Drive
              </strong>
            </div>
          </>
        )}
      </div>
      <div className="pass">
        <span className="micro">Payment demo · No money moves</span>
        <h3>{status === 'paid' ? 'You’re in.' : 'Day pass'}</h3>
        <div className="cost">
          UGX 1,000 <small>/ 24 hours</small>
        </div>
        <div role="status">
          {status === 'paid' ? (
            <>
              <Check /> One active pass
              {state.duplicates > 0 && <div>Repeat confirmation ignored ({state.duplicates}).</div>}
            </>
          ) : status === 'failed' ? (
            'Payment failed. No pass issued.'
          ) : status === 'pending' ? (
            'Awaiting confirmation…'
          ) : (
            'Unlock the sample film for a day.'
          )}
        </div>
        {status === 'paid' ? (
          <div className="row">
            <button className="btn" onClick={() => act('confirm')}>
              Replay confirmation
            </button>
            <button
              aria-label="Reset day pass"
              className="reset"
              onClick={() => {
                act('reset')
                setFail(false)
              }}
            >
              <RotateCcw />
            </button>
          </div>
        ) : (
          <>
            <button
              className="btn"
              disabled={status === 'pending'}
              onClick={() => {
                if (status === 'failed') setFail(false)
                act('start')
              }}
            >
              {status === 'failed' ? 'Retry payment' : status === 'pending' ? 'Processing…' : 'Try day pass'}
            </button>
            {!compact && status === 'ready' && (
              <label className="check">
                <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} />
                Simulate failed payment
              </label>
            )}
          </>
        )}
        <Note
          detail={
            <span>
              Order {status === 'paid' ? 'confirmed' : status} · {state.entitlements} access{' '}
              {state.entitlements ? 'record' : 'records'} · Playback{' '}
              {state.entitlements ? 'unlocked' : 'locked'}. One order can only create one pass.
            </span>
          }
        >
          Illustrative checkout · Local playback
        </Note>
      </div>
    </div>
  )
}
const songs = ['Night Drive', 'Kampala Dawn', 'Blue Taxi']
export function Requests() {
  const [role, setRole] = useState('Listener')
  const [queue, send] = useReducer(requests, [])
  const [song, choose] = useState(songs[0])
  const current = queue.find((s) => s.song === song)
  const waiting = queue.filter((s) => !s.accepted)
  return (
    <div className="requests">
      <Options label="Role" items={['Listener', 'Presenter']} value={role} onChange={setRole} />
      <div className="consoles" data-role={role}>
        <div className="listener-form">
          <span className="micro">
            <Headphones /> Listener
          </span>
          <h3>Play my song</h3>
          <label htmlFor="song" className="sr">
            Choose a song
          </label>
          <select id="song" value={song} onChange={(e) => choose(e.target.value)}>
            {songs.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button className="btn" disabled={!!current} onClick={() => send({ song, action: 'send' })}>
            {current ? 'Request sent' : 'Send request'}
          </button>
          <p role="status">
            {current?.accepted
              ? 'The presenter has seen your request.'
              : current
                ? 'Waiting for the presenter.'
                : 'Choose a track for Side B.'}
          </p>
        </div>
        <div className="host">
          <span className="micro">
            <Radio /> Presenter console
          </span>
          <h3>
            Requests <sup>{waiting.length}</sup>
          </h3>
          <div aria-live="polite">
            {queue.length === 0 ? (
              <div className="empty">
                <span className="soundprint" aria-hidden="true">
                  {Array.from({ length: 38 }, (_, i) => (
                    <i
                      key={i}
                      style={{ height: 15 + Math.cos(i / 3) ** 2 * 70 * Math.sin(i * 11) ** 2 + '%' }}
                    />
                  ))}
                </span>
                Waiting for the first song
              </div>
            ) : (
              queue.map((s) => (
                <div className="request" key={s.song}>
                  {s.song}
                  {s.accepted ? (
                    <span>
                      <Check size={18} /> Seen
                    </span>
                  ) : (
                    <button onClick={() => send({ song: s.song, action: 'accept' })}>Acknowledge</button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <Note detail="Both roles read the same local queue. Acknowledging a song changes its status on the listener’s screen.">
        One device ·{' '}
        {queue.length === 0
          ? 'Send a request to try the presenter desk.'
          : waiting.length
            ? 'Open the presenter desk to acknowledge.'
            : 'Check the listener’s screen for the reply.'}
      </Note>
    </div>
  )
}
const amount = (n: number) => n.toLocaleString('en-UG')
export function Fleet() {
  const [vehicle, choose] = useState<Vehicle>('Boda')
  const [day, select] = useState(-1)
  const { incomes, received, maintenance, balance, missing } = statement(vehicle, day)
  return (
    <div className="fleet" data-enquiry-option={vehicle}>
      <div className="vehicle">
        <div className="row">
          <span className="micro">Sample week · UGX</span>
          <Options<Vehicle> label="Vehicle" items={['Boda', 'Car']} value={vehicle} onChange={choose} />
        </div>
        <div className="bars">
          {incomes.map((n, i) => (
            <button
              key={i}
              aria-label={days[i] + (n === null ? ' missing' : ' ' + amount(n))}
              aria-pressed={day === i}
              onClick={() => select(i)}
            >
              <span>{n === null ? '—' : n ? n / 1000 + 'k' : '0'}</span>
              <i
                style={{
                  height: n === null ? '5%' : Math.max(2, n / (vehicle === 'Boda' ? 260 : 1040)) + '%',
                }}
              />
              {days[i]}
            </button>
          ))}
        </div>
        <button className="text-link" aria-pressed={day === -1} onClick={() => select(-1)}>
          Full week
        </button>
      </div>
      <div className="statement">
        <div className="micro">
          {vehicle === 'Boda' ? <Bike /> : <CarFront />} {vehicle} / {days[day] ?? 'Weekly statement'}
        </div>
        <h3>{day >= 0 && missing ? 'Unrecorded' : amount(balance)}</h3>
        <p>Owner balance · UGX</p>
        <dl>
          <div>
            <dt>Remittances</dt>
            <dd>{missing && day >= 0 ? 'Missing' : amount(received)}</dd>
          </div>
          <div>
            <dt>Maintenance</dt>
            <dd>− {amount(maintenance)}</dd>
          </div>
        </dl>
        <p aria-live="polite">
          {missing
            ? 'Missing entry · Awaiting a record'
            : received === 0
              ? 'Zero remittance recorded'
              : 'All entries recorded'}
        </p>
        <Note
          detail={
            missing && day >= 0
              ? 'A missing entry cannot be reconciled.'
              : amount(received) +
                ' − ' +
                amount(maintenance) +
                ' = UGX ' +
                amount(balance) +
                ' from recorded entries.'
          }
        >
          Illustration only. Terms are agreed individually.
        </Note>
        <Link className="btn" href={'/contact?service=fleet-management&option=' + vehicle}>
          Discuss my {vehicle.toLowerCase()}
        </Link>
      </div>
    </div>
  )
}
