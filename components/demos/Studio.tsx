'use client'
import { useState, useEffect, useRef, useReducer } from 'react'
import {
  Play,
  Pause,
  MonitorPlay,
  RadioTower,
  Wifi,
  Router,
  Laptop,
  Smartphone,
  HardDrive,
  ListOrdered,
  Settings,
  CloudUpload,
  Volume2,
  Check,
  Earth,
} from 'lucide-react'
import { createLoop, patterns } from '@/lib/sound'
import { firstShot, switcher, type Shot } from '@/lib/state'
import { Note, Options } from './Tools'
import { Player } from './Projects'
import { StageCamera } from '../Prints'
import { Scene } from '../Scene'
export function Apps() {
  const [platform, set] = useState('Android'),
    [offline, toggle] = useState(false),
    [programme, select] = useState(0),
    [playing, play] = useState(false)
  const shows = ['Night Drive', 'Morning ferry', 'After Hours']
  return (
    <div className="apps">
      <div className="app-copy">
        <span className="micro">Pocket TV · App study</span>
        <h3>Pick a programme</h3>
        <Options label="Platform" items={['Android', 'iOS']} value={platform} onChange={set} />
        <label className="check">
          <input
            type="checkbox"
            checked={offline}
            onChange={() => {
              toggle(!offline)
              play(false)
            }}
          />
          Go offline
        </label>
        <Note detail="The catalogue supplies programme IDs and artwork. Playback needs a stream. Cached titles stay available when the device is offline.">
          Browse three silent clips. Each platform puts the player controls within reach.
        </Note>
      </div>
      <div className="device" data-os={platform}>
        <div className="phone-top">
          <b>{platform === 'iOS' ? 'Watch now' : 'Pocket TV'}</b>
          {offline ? 'Offline' : <Wifi size={18} />}
        </div>
        <div className="phone-media">
          {playing ? <Player scene={programme} title={shows[programme]} /> : <Scene variant={programme} />}
        </div>
        <button className="btn" disabled={offline} onClick={() => play(!playing)}>
          {playing ? <Pause /> : <Play />}
          {offline ? 'Reconnect to play' : playing ? 'Close player' : 'Play ' + shows[programme]}
        </button>
        <div className="show-list">
          {shows.map((s, i) => (
            <button
              aria-pressed={i === programme}
              key={s}
              onClick={() => {
                select(i)
                play(false)
              }}
            >
              <Scene variant={i} />
              {s}
              {i === programme && <Check size={17} />}
            </button>
          ))}
        </div>
        <div className="home-line" aria-hidden="true">
          {platform === 'Android' ? '◁     ○     □' : '━━━━━━'}
        </div>
      </div>
    </div>
  )
}
const checklist = [
  'Release build',
  'Signing',
  'Store assets',
  'Privacy information',
  'Device testing',
  'Submission',
]
const releaseSteps: Record<string, string[]> = {
  Android: [
    'Generate a versioned release app bundle.',
    'Check the upload key and Play signing setup.',
    'Prepare an icon, feature graphic and phone screenshots.',
    'Review permissions and the Data safety declaration.',
    'Run the internal testing track on target Android versions.',
    'Review the production release in Play Console.',
  ],
  iOS: [
    'Archive a release build with a unique build number.',
    'Check the distribution certificate and provisioning profile.',
    'Prepare App Store icons and screenshots at the required sizes.',
    'Complete App Privacy details and check permission prompts.',
    'Check a TestFlight build on supported iPhones.',
    'Complete App Store Connect review information and submit.',
  ],
}
export function Release() {
  const [platform, set] = useState('Android')
  const [done, mark] = useState<Record<string, boolean[]>>({ Android: [], iOS: [] })
  const checked = done[platform]
  const next = checklist.findIndex((_, i) => !checked[i])
  return (
    <div className="release">
      <div>
        <Options label="Store platform" items={['Android', 'iOS']} value={platform} onChange={set} />
        <h3>{checked.filter(Boolean).length} / 6</h3>
        <p className="micro">
          {platform === 'Android' ? 'Google Play' : 'App Store'} ·{' '}
          {next < 0 ? 'Checklist complete' : 'Next up'}
        </p>
        <p aria-live="polite">
          {next < 0 ? 'The store decides the outcome of its review.' : releaseSteps[platform][next]}
        </p>
        <Note detail="Each platform keeps a separate list. The first unchecked item determines the next step.">
          A private checklist for this visit. No uploads needed.
        </Note>
      </div>
      <div>
        {checklist.map((s, i) => (
          <label key={s} className="check">
            <input
              type="checkbox"
              checked={!!checked[i]}
              onChange={() =>
                mark({ ...done, [platform]: checklist.map((_, j) => (i === j ? !checked[j] : !!checked[j])) })
              }
            />
            {s}
          </label>
        ))}
      </div>
    </div>
  )
}
function Camera({ shot }: { shot: Shot }) {
  return (
    <div className="camera">
      <StageCamera close={shot.scene === 1} />
      {shot.caption && <b>{shot.caption}</b>}
    </div>
  )
}
export function Live() {
  const [s, act] = useReducer(switcher, firstShot)
  return (
    <div className="live">
      <div>
        <span className="micro">Preview · Private</span>
        <Camera shot={s.preview} />
        <Options
          label="Preview scene"
          items={['Wide shot', 'Microphone']}
          value={s.preview.scene ? 'Microphone' : 'Wide shot'}
          onChange={(v) => act({ scene: v === 'Wide shot' ? 0 : 1 })}
        />
        <label>
          Lower third
          <input
            value={s.preview.caption}
            maxLength={44}
            onChange={(e) => act({ caption: e.target.value })}
          />
        </label>
        <button className="btn orange" onClick={() => act('cut')}>
          Cut to programme
        </button>
      </div>
      <div>
        <span className="micro">
          <RadioTower size={18} /> Programme · Audience view
        </span>
        <div aria-live="polite">
          <Camera shot={s.programme} />
        </div>
        <Note detail="A cut swaps the two feeds, including their captions. The previous programme is now ready for editing in preview.">
          Only this feed reaches the audience. The two scenes are local illustrations.
        </Note>
      </div>
    </div>
  )
}
export function Track() {
  const [active, change] = useState([true, true, true, true]),
    [playing, play] = useState(false),
    [mix, set] = useState('Processed')
  const engine = useRef<ReturnType<typeof createLoop> | null>(null),
    root = useRef<HTMLDivElement>(null)
  function stop() {
    engine.current?.stop()
    engine.current = null
    play(false)
  }
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
    })
    observer.observe(root.current!)
    function hide() {
      if (document.hidden) stop()
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', hide)
      engine.current?.stop()
      engine.current = null
    }
  }, [])
  useEffect(() => engine.current?.set(active, mix === 'Processed', 0.8), [mix, active])
  return (
    <div className="track" ref={root}>
      <div className="tools">
        <span className="micro">
          <Volume2 /> Kampala loop · 100 BPM
        </span>
        <Options label="Mix" items={['Raw', 'Processed']} value={mix} onChange={set} />
      </div>
      <div className="tracks" data-playing={playing}>
        {['Drums', 'Bass', 'Keys', 'Lead'].map((s, i) => (
          <button
            key={s}
            aria-pressed={active[i]}
            onClick={() => change(active.map((a, j) => (i === j ? !a : a)))}
          >
            {s}
            <span>
              {patterns[i].map((n, j) => (
                <i key={j} data-note={!!n} />
              ))}
            </span>
          </button>
        ))}
      </div>
      <button
        className="btn orange"
        onClick={() => {
          if (playing) return stop()
          const audio = createLoop()
          audio.set(active, mix === 'Processed', 0.8)
          audio.play()
          engine.current = audio
          play(true)
        }}
      >
        {playing ? <Pause /> : <Play />}
        {playing ? 'Stop loop' : 'Play loop'}
      </button>
      <Note detail="Four 16-step patterns share one audio clock. Switching a part changes its level without restarting it. Processing softens the high notes.">
        Select a track to mute it. The playhead follows one bar of original music.
      </Note>
    </div>
  )
}
const pipeline = [
  ['Upload', CloudUpload],
  ['Queue', ListOrdered],
  ['Worker', Settings],
  ['Storage', HardDrive],
  ['Playback', MonitorPlay],
] as const
export function Cloud() {
  const [stage, step] = useState(-1),
    [paused, toggle] = useState(false)
  useEffect(() => {
    if (stage < 0 || stage >= 4 || (stage >= 1 && paused && stage < 3)) return
    const timer = setTimeout(() => step((s) => s + 1), 1300)
    return () => clearTimeout(timer)
  }, [paused, stage])
  return (
    <div className="cloud">
      <div className="tools">
        <h3>Session.mp4</h3>
        <span role="status">
          {stage < 0
            ? 'Ready for upload'
            : stage === 4
              ? 'Ready to play'
              : paused && stage === 1
                ? 'Waiting in queue'
                : paused && stage === 2
                  ? 'Processing paused'
                  : pipeline[stage][0]}
        </span>
      </div>
      <div className="pipeline">
        {pipeline.map(([s, Icon], i) => (
          <div key={s} data-done={stage >= i} aria-current={stage === i ? 'step' : undefined}>
            <Icon />
            {s}
          </div>
        ))}
      </div>
      <div className="row">
        <button className="btn" onClick={() => step(0)} disabled={stage >= 0 && stage < 4}>
          {stage === 4 ? 'Upload again' : 'Upload sample'}
        </button>
        <button className="text-link" onClick={() => toggle(!paused)}>
          {paused ? 'Resume worker' : 'Pause worker'}
        </button>
      </div>
      {stage === 4 && <Player />}
      <Note detail="A queue holds work until a processor can prepare the playable file. Pausing the worker leaves existing streams in storage available.">
        Local job simulation · The player appears when processing is complete.
      </Note>
    </div>
  )
}
const links = ['Internet', 'Studio cable', 'Wi-Fi']
export function Network() {
  const [link, choose] = useState(links[0]),
    [down, out] = useState(false)
  const devices = [
    ['Encoder', RadioTower],
    ['Studio PC', Laptop],
    ['Phone', Smartphone],
    ['Guest laptop', Laptop],
  ] as const
  const affected = devices.map((_, i) => down && (link === links[0] || link === links[i < 2 ? 1 : 2]))
  return (
    <div className="network">
      <div className="diagram">
        <svg
          viewBox="0 0 600 300"
          preserveAspectRatio="none"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M300 28V138" className={down && link === links[0] ? 'cut' : ''} />
          {[0, 1].map((i) => (
            <path
              key={i}
              className={affected[i * 2] ? 'cut' : ''}
              d={i ? 'M300 138H450V192H375V264M450 192H525V264' : 'M300 138H150V192H75V264M150 192H225V264'}
            />
          ))}
        </svg>
        <div className="node">
          <Earth />
          Internet
        </div>
        <div className="node">
          <Router />
          Router
        </div>
        <div className="endpoints">
          {devices.map(([s, Icon], i) => (
            <div key={s} data-down={affected[i]}>
              <Icon />
              {s}
              <small>{affected[i] ? 'Offline' : 'Online'}</small>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3>Studio network</h3>
        <Options label="Connection" items={links} value={link} onChange={choose} />
        <button className="btn orange" onClick={() => out(!down)}>
          {down ? 'Restore link' : 'Take offline'}
        </button>
        <p aria-live="polite">
          {down
            ? 'Offline · ' +
              devices
                .filter((_, i) => affected[i])
                .map((d) => d[0])
                .join(', ')
            : 'All devices connected'}
        </p>
        <Note detail="The encoder and studio PC share a cable. The phone and guest laptop use Wi-Fi. Both branches depend on one internet link.">
          Select a link to simulate a fault on this fictional station network.
        </Note>
      </div>
    </div>
  )
}
