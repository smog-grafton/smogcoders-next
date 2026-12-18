'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Plus, Minus } from 'lucide-react'
import { AnimatePresence, LazyMotion, domAnimation, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { Discipline, Service, DisciplineId } from '@/lib/models'
import { Bird } from './demos/Design'

export function Plate({ id }: { id: DisciplineId }) {
  const lines = Array.from({ length: 20 }, (_, i) => i)
  return (
    <div aria-hidden="true" className={'plate ' + id}>
      {id === 'design' ? (
        <Bird stage={64} />
      ) : (
        <svg viewBox="0 0 400 310" fill="none" stroke="currentColor" strokeWidth="3">
          {id === 'software' && (
            <g transform="skewY(-9) translate(0 34)">
              {[0, 1, 2].map((i) => (
                <g key={i} transform={'translate(' + i * 26 + ' ' + i * 27 + ')'}>
                  <rect x="26" y="28" width="274" height="190" fill="#c7c2fb" />
                  <path d="M26 54h274M40 40h7m5 0h7m5 0h7M47 80h94v111H47zM159 80h119m-119 18h89m-89 18h99m-99 19h72m-72 52h44" />
                  <circle cx="94" cy="135" r="35" fill="currentColor" />
                </g>
              ))}
            </g>
          )}
          {id === 'broadcast' && (
            <>
              {lines.slice(0, 9).map((i) => (
                <circle key={i} cx="200" cy="128" r={i * 13 + 11} />
              ))}
              <path d="M159 296 200 128 241 296M174 248h52l-39-57h26l-39 57" strokeWidth="8" />
              <circle cx="200" cy="128" r="14" fill="currentColor" />
            </>
          )}
          {id === 'audio' &&
            lines.map((i) => (
              <path
                key={i}
                d={
                  'M-10 155C80 ' +
                  (i * 28 - 250) +
                  ' 140 ' +
                  (490 - i * 28) +
                  ' 200 155S310 ' +
                  (i * 29 - 210) +
                  ' 410 155'
                }
              />
            ))}
          {id === 'infrastructure' &&
            [0, 1, 2].map((i) => (
              <g key={i} transform={'translate(0 ' + (2 - i) * 56 + ')'} fill="#d3e3e7">
                <path d="M53 83 191 15 344 83V118L200 194 53 118ZM53 83l147 70 144-70M200 153v41M239 150l91-46" />
                <circle cx="94" cy="122" r="5" fill="currentColor" />
              </g>
            ))}
          {id === 'mobility' && (
            <g transform="rotate(-15 200 150)">
              {[118, 286].map((x) => (
                <circle key={x} cx={x} cy="197" r="62" strokeWidth="20" />
              ))}
              <path
                d="M118 197 157 108 238 197H118L224 91 286 197M222 91l-12-25h41M124 106h56"
                strokeWidth="15"
              />
            </g>
          )}
        </svg>
      )}
    </div>
  )
}
export function ServiceIndex({ disciplines, services }: { disciplines: Discipline[]; services: Service[] }) {
  const [active, choose] = useState<DisciplineId | null>(disciplines[0]?.id)
  const reduced = useReducedMotion()
  return (
    <div className="service-index">
      <div>
        {disciplines.map((d) => (
          <div className="discipline" key={d.id} id={d.id}>
            <button
              aria-expanded={active === d.id}
              aria-controls={d.id + '-links'}
              onClick={() => choose(active === d.id ? null : d.id)}
            >
              {d.name}
              {active === d.id ? <Minus /> : <Plus />}
            </button>
            <div hidden={active !== d.id} id={d.id + '-links'}>
              <p>{d.summary}</p>
              <div className="service-links">
                {services
                  .filter((s) => s.discipline === d.id)
                  .map((s) => (
                    <Link key={s.slug} href={'/services/' + s.slug}>
                      {s.name}
                    </Link>
                  ))}
              </div>
              <div className="inline-art">
                <Plate id={d.id} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <LazyMotion features={domAnimation}>
        <AnimatePresence initial={false}>
          <m.div
            key={active}
            className="index-art"
            initial={reduced ? false : { opacity: 0.65, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Plate id={active ?? 'design'} />
          </m.div>
        </AnimatePresence>
      </LazyMotion>
    </div>
  )
}
export function Invite({ services }: { services: Service[] }) {
  const [service, choose] = useState('')
  return (
    <section className="wrap invite">
      <h2>
        What are you
        <br /> working on<span>?</span>
      </h2>
      <div>
        <label>
          Choose a service
          <select value={service} onChange={(e) => choose(e.target.value)}>
            <option value="">I’m still deciding</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <Link className="btn orange" href={'/contact' + (service ? '?service=' + service : '')}>
          Start a project
        </Link>
      </div>
    </section>
  )
}
