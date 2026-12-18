'use client'
import { useEffect, useReducer, useState, useRef } from 'react'
import {
  AudioLines,
  Radio as RadioIcon,
  VolumeX,
  Volume2,
  RadioTower,
  Cable,
  SlidersVertical,
  Smartphone,
} from 'lucide-react'
import Link from 'next/link'
import { preload } from 'react-dom'
import { mixer, quiet, isLive } from '@/lib/state'
import { createLoop } from '@/lib/sound'

function Faceplate({ level, change, live }: { level: number; change: (n: number) => void; live: boolean }) {
  return (
    <div className="faceplate">
      <i />
      <i />
      <i />
      <i />
      <span className="lamp" data-on={live}>
        <b />
        {live ? 'ON' : 'OFF'} AIR
      </span>
      <div className="fader">
        <svg viewBox="0 0 84 248" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 41 }, (_, i) => (
            <path
              key={i}
              d={
                'M' +
                (i % 5 === 0 ? 8 : 15) +
                ' ' +
                (i * 6 + 4) +
                'H26 M46 ' +
                (i * 6 + 4) +
                'H' +
                (i % 5 === 0 ? 62 : 55)
              }
              stroke="#514f49"
              strokeWidth={i % 5 === 0 ? 1.6 : 1}
            />
          ))}
          {['+6', '0', '5', '10', '15', '20', '30', '40', '∞'].map((n, i) => (
            <text x="66" y={7 + i * 30} key={n} fontSize="10" fontFamily="monospace">
              {n}
            </text>
          ))}
          <rect x="32" y="0" width="8" height="248" rx="4" fill="#111" />
        </svg>
        <span className="cap" style={{ top: 100 - level + '%' }} />
        <input
          type="range"
          aria-label="Broadcast fader"
          min={0}
          max={100}
          value={level}
          onChange={(e) => change(Number(e.target.value))}
        />
      </div>
      <span className="channel">CH 01</span>
    </div>
  )
}
const steps = [
  ['Console', SlidersVertical],
  ['Encoder', Cable],
  ['Stream host', RadioTower],
  ['Player', Smartphone],
] as const
export default function Radio({ extended = false }: { extended?: boolean }) {
  preload('/side-b.svg', { as: 'image', fetchPriority: 'high' })
  const [state, dispatch] = useReducer(mixer, quiet)
  const [kit, setKit] = useState('Studio mixer')
  const audio = useRef<ReturnType<typeof createLoop> | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const live = isLive(state)
  useEffect(() => {
    const current = root.current!
    function silence() {
      if (audio.current) {
        audio.current.stop()
        audio.current = null
        dispatch('silence')
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) silence()
    })
    observer.observe(current)
    function hide() {
      if (document.hidden) silence()
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', hide)
      audio.current?.stop()
      audio.current = null
    }
  }, [])
  function operate(action: Parameters<typeof mixer>[1]) {
    const next = mixer(state, action)
    if (isLive(next) && next.sound) {
      audio.current ??= createLoop()
      audio.current.set([true, true, true, true], true, next.level / 100)
      audio.current.play()
    } else {
      audio.current?.stop()
      audio.current = null
    }
    dispatch(action)
  }
  return (
    <div className={'radio' + (extended ? ' extended' : '')} ref={root}>
      <div className="deck" data-live={live}>
        <div className="vinyl" aria-hidden="true">
          <div />
        </div>
        <div
          className="sleeve"
          role="img"
          aria-label="Side B, an orange Kampala Radio record sleeve with sound waves crossing a cream sun"
        />
        <div className="listener" aria-hidden={!live}>
          <span className="micro">Listener · Now playing</span>
          <strong>Side B</strong>
          <span>Kampala Radio</span>
          <div className="meter">
            {Array.from({ length: 27 }, (_, i) => (
              <i key={i} style={{ height: 25 + ((i * 43) % 70) + '%', animationDelay: -i * 0.1 + 's' }} />
            ))}
          </div>
        </div>
        <div className="path how">
          <strong>Signal path</strong>
          {steps.map(([name, Icon], i) => (
            <span key={name} className={live || (!i && state.level) ? 'active' : ''}>
              <Icon />
              {name}
              <b>{i === 1 && !state.connected ? 'Offline' : live || (!i && state.level) ? 'Live' : 'Idle'}</b>
            </span>
          ))}
          {!extended && (
            <button className="text-link" onClick={() => operate('encoder')}>
              {state.connected ? 'Disconnect' : 'Reconnect'} encoder
            </button>
          )}
        </div>
        <Faceplate level={state.level} change={operate} live={live} />
      </div>
      <div className="deck-bar">
        <div className="demo-label">
          <AudioLines />
          <span>
            <b>Side B</b>
            <small className="micro">Studio demo</small>
          </span>
        </div>
        <button className="btn orange" onClick={() => operate('switch')}>
          <RadioIcon />
          {state.level ? 'Go off air' : 'Go on air'}
        </button>
        <button
          className="mute"
          aria-label={state.sound ? 'Mute sound' : 'Enable sound'}
          aria-pressed={state.sound}
          onClick={() => operate('sound')}
        >
          {state.sound ? <Volume2 /> : <VolumeX />}
        </button>
      </div>
      <span className="sr" role="status">
        {live ? 'On air' : !state.connected ? 'Encoder disconnected' : 'Off air'}
      </span>
      {extended && (
        <div className="station-tools" data-enquiry-option={kit}>
          <span className="micro">Studio connections</span>
          <div className="row">
            <button className="btn" onClick={() => operate('encoder')}>
              {state.connected ? 'Disconnect' : 'Reconnect'} encoder
            </button>
            <span role="status">
              Website &amp; mobile ·{' '}
              {live ? 'Playing Side B' : state.connected ? 'Waiting for console' : 'Signal lost'}
            </span>
          </div>
          <label>
            What does your station have?
            <select value={kit} onChange={(e) => setKit(e.target.value)}>
              {['Studio mixer', 'FM studio and encoder', 'Online stream', 'Starting from scratch'].map(
                (s) => (
                  <option key={s}>{s}</option>
                ),
              )}
            </select>
          </label>
          <Link
            className="btn orange"
            href={'/contact?service=online-radio&option=' + encodeURIComponent(kit)}
          >
            Discuss my station
          </Link>
        </div>
      )}
    </div>
  )
}
