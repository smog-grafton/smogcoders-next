'use client'
import { useEffect, useRef, useState } from 'react'
import { Globe, Menu, GripVertical } from 'lucide-react'
import { Options, Note } from './Tools'
import { Scene } from '../Scene'

export function Bird({ stage = 100 }: { stage?: number }) {
  return (
    <svg viewBox="0 0 300 260" aria-hidden="true">
      <g
        className={stage > 74 ? 'how' : ''}
        fill="none"
        stroke="currentColor"
        strokeWidth=".85"
        opacity=".66"
      >
        {[24, 70, 115, 161, 207, 253].map((x) => (
          <path key={x} d={'M' + x + ' 0v260M0 ' + x + 'h300'} />
        ))}
        <circle cx="115" cy="115" r="91" />
        <circle cx="207" cy="70" r="46" />
        <path d="M24 24l229 229M24 253 253 24M24 207l183-183" />
      </g>
      <path
        fillRule="evenodd"
        d="M24 24H70C120 24 161 65 161 115V70C161 8 253 8 253 70L292 100H239C239 178 186 229 97 229L49 252 89 194C43 175 24 132 24 97L115 146C59 100 24 91 24 24ZM198 64a10 10 0 1 0 20 0 10 10 0 0 0-20 0Z"
        fill="currentColor"
        fillOpacity={Math.max(0, (stage - 55) / 45)}
        stroke="currentColor"
        pathLength={100}
        strokeDasharray={stage > 70 ? 'none' : stage * 1.45 + ' 110'}
        strokeWidth="3"
      />
      <g className={stage > 74 ? 'how' : ''} stroke="currentColor" strokeWidth="1.5">
        <path fill="none" d="M70 24H120M161 65V115M161 8V70M253 8V70M239 100V178M97 229h89" />
        {[
          [70, 24],
          [120, 24],
          [161, 65],
          [161, 115],
          [161, 8],
          [161, 70],
          [253, 8],
          [253, 70],
          [239, 100],
          [239, 178],
          [97, 229],
          [186, 229],
        ].map(([x, y]) => (
          <circle key={x + '-' + y} cx={x} cy={y} r="3.3" fill="#fff" />
        ))}
      </g>
    </svg>
  )
}
export function Identity() {
  const [stage, set] = useState(100),
    [palette, pick] = useState('Cobalt')
  return (
    <div className="identity" data-colour={palette}>
      <div className="brand-study">
        <div className="bird">
          <Bird stage={stage} />
        </div>
        <div className="applications">
          <div className="app-icon">
            <Bird />
            <span>App icon</span>
          </div>
          <div className="letterhead">
            <div>
              <Bird /> Ndege
            </div>
            <hr />
            <p>Studio stationery</p>
          </div>
          <div className="sign">
            <Bird />
            Ndege
          </div>
        </div>
      </div>
      <div className="tools">
        <label>
          Construction · {stage < 35 ? 'Guides' : stage < 75 ? 'Bézier paths' : 'Final mark'}
          <input
            aria-label="Construction stage"
            type="range"
            value={stage}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
        <Options label="Brand palette" items={['Cobalt', 'Clay', 'Forest']} value={palette} onChange={pick} />
      </div>
      <Note detail="The circular head and open wing keep the silhouette clear. The app icon drops the wordmark so the eye remains visible.">
        Ndege · An original identity study for screen, stationery and signage.
      </Note>
    </div>
  )
}
const formats = { 'Web flyer': '16 / 9', 'Music cover': '1 / 1', 'Event poster': '2 / 3', Billboard: '3 / 1' }
export function Artwork() {
  const [format, pick] = useState<keyof typeof formats>('Event poster')
  return (
    <div className="artwork">
      <div className="poster-well">
        <div className="poster" data-format={format} style={{ aspectRatio: formats[format] }}>
          <Scene variant={2} />
          <strong>
            After
            <br />
            Hours
          </strong>
          <span>Friday / 8 pm</span>
          <b>Live in Kampala</b>
        </div>
      </div>
      <div className="artwork-copy">
        <span className="micro">After Hours · {formats[format].replace(' / ', ' × ')}</span>
        <h3>Music after dark</h3>
        <Options
          label="Format"
          items={Object.keys(formats) as (keyof typeof formats)[]}
          value={format}
          onChange={pick}
        />
        <Note
          detail={
            {
              'Event poster': 'The stacked title leaves the lower third for the event details.',
              Billboard: 'The headline occupies the left half. The time is enlarged for a passing driver.',
              'Web flyer': 'The skyline stays visible next to the title at widescreen sizes.',
              'Music cover': 'A square crop frames the sun. The title remains visible as a thumbnail.',
            }[format]
          }
        >
          One evening, four original layouts. Select a placement to see the crop.
        </Note>
      </div>
    </div>
  )
}
export function Responsive() {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [available, measure] = useState(960)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => measure(Math.floor(entry.contentRect.width)))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  const previewWidth = width || (available < 560 ? 360 : 960)
  const scale = Math.min(1, available / previewWidth)
  const [menu, setMenu] = useState(false)
  const [section, setSection] = useState('Programme')
  const sizes = { Mobile: 360, Tablet: 640, Desktop: 960 }
  return (
    <div className="responsive">
      <div className="tools">
        <Options
          label="Layout width"
          items={Object.keys(sizes) as (keyof typeof sizes)[]}
          value={
            (Object.keys(sizes) as (keyof typeof sizes)[]).find(
              (k) => sizes[k] === previewWidth,
            ) as keyof typeof sizes
          }
          onChange={(v) => setWidth(sizes[v])}
        />
        <span className="micro">{previewWidth} px</span>
      </div>
      <div className="resize-area" ref={box}>
        <div className="resize-frame" style={{ width: previewWidth * scale }}>
          <div className="mini" style={{ width: previewWidth, zoom: scale }}>
            <div className="mini-nav">
              <b>
                <Globe /> Open Field
              </b>
              <button
                className="mini-menu"
                aria-label="Preview menu"
                aria-expanded={menu}
                onClick={() => setMenu(!menu)}
              >
                <Menu />
              </button>
              <div data-open={menu}>
                {['Programme', 'About'].map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSection(s)
                      setMenu(false)
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="mini-body">
              <div>
                <span>Exhibition / Kampala</span>
                <h3>{section === 'Programme' ? 'Light on the lake' : 'Open Field'}</h3>
                <p>
                  {section === 'Programme'
                    ? 'Saturday · 10 am — 6 pm'
                    : 'Prints and stories from the lakeshore.'}
                </p>
              </div>
              <Scene variant={1} />
            </div>
          </div>
          <button
            role="slider"
            aria-label="Resize preview"
            aria-valuenow={previewWidth}
            aria-valuemin={280}
            aria-valuemax={960}
            className="grip"
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId) && box.current)
                setWidth(
                  Math.min(
                    960,
                    Math.max(280, Math.round(e.clientX - box.current.getBoundingClientRect().left)),
                  ),
                )
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault()
                setWidth((w) =>
                  Math.min(960, Math.max(280, (w || previewWidth) + (e.key === 'ArrowLeft' ? -20 : 20))),
                )
              }
            }}
          >
            <GripVertical />
          </button>
        </div>
      </div>
      <Note detail="At 560 px the image takes its own row and the links fold into a menu. The grid follows the preview container.">
        Open Field · Drag the edge or choose a size. Wider layouts scale down to fit smaller screens.
      </Note>
    </div>
  )
}
const initial = { title: 'Morning voices', time: '08:00' }
export function Editor() {
  const [saved, publish] = useState(initial),
    [draft, edit] = useState(initial),
    [preview, show] = useState(false),
    [message, say] = useState('')
  const dirty = saved.title !== draft.title || saved.time !== draft.time
  const valid = draft.title.trim().length >= 3 && !!draft.time
  const article = preview ? draft : saved
  return (
    <div className="editor">
      <div className="edit-fields">
        <span className="micro">Editor · {dirty ? 'Unsaved draft' : 'Published locally'}</span>
        <label>
          Headline
          <input
            maxLength={52}
            value={draft.title}
            onChange={(e) => {
              edit({ ...draft, title: e.target.value })
              say('')
            }}
          />
        </label>
        <label>
          Programme time
          <input
            type="time"
            value={draft.time}
            onChange={(e) => {
              edit({ ...draft, time: e.target.value })
              say('')
            }}
          />
        </label>
        <div className="row">
          <button
            className="btn"
            onClick={() => {
              if (!valid) return say('Enter a headline of at least 3 characters and a time.')
              publish(draft)
              show(false)
              say('Published locally.')
            }}
          >
            Publish locally
          </button>
          <button
            className="text-link"
            onClick={() => {
              edit(initial)
              publish(initial)
              show(false)
              say('Reset complete.')
            }}
          >
            Reset
          </button>
        </div>
        <p role="status">{message}</p>
      </div>
      <div className="public">
        <Options
          label="Page state"
          items={['Public page', 'Draft preview']}
          value={preview ? 'Draft preview' : 'Public page'}
          onChange={(v) => show(v === 'Draft preview')}
        />
        <div>
          <Scene variant={1} />
          <span className="micro">{article.time} · Kampala radio</span>
          <h3>{article.title}</h3>
        </div>
        <Note detail="The public heading and programme time read only the last published revision. Preview reads the draft.">
          {preview ? 'Only the editor sees this draft.' : 'What listeners see on the website.'}
        </Note>
      </div>
    </div>
  )
}
