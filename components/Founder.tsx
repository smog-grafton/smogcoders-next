'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Mark } from './Brand'

export default function Founder({ full = false }: { full?: boolean }) {
  const panel = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = panel.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let disposed = false,
      cleanup = () => {}
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ])
        if (disposed) return
        gsap.registerPlugin(ScrollTrigger)
        const context = gsap.context(() => {
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: 'top 95%', end: 'center center', scrub: 0.55 } })
            .from('.founder-symbol path', {
              x: (i: number) => (i % 2 ? -72 : 72),
              stagger: 0.08,
              duration: 0.6,
            })
            .from('.founder-symbol svg', { rotation: -12, scale: 0.82, duration: 0.5 }, 0.12)
            .from('.signature', { x: -30, opacity: 0.45 }, 0.28)
        }, el)
        cleanup = () => context.revert()
      },
      { rootMargin: '200px' },
    )
    observer.observe(el)
    return () => {
      disposed = true
      observer.disconnect()
      cleanup()
    }
  }, [])
  return (
    <section className="founder" ref={panel}>
      <div className="wrap">
        <div className="founder-symbol">
          <Mark />
        </div>
        <div>
          <span className="micro">Founder · Kampala, Uganda</span>
          <h2 className="signature">
            Mulinda
            <br />
            Akiibu<span>.</span>
          </h2>
          <p>
            Known as Smog, Mulinda works on both sides of the studio desk. He designs the station identity,
            sets up the broadcast and builds the player that carries it to a phone.
          </p>
          {full ? (
            <p>
              That same mix of design and operations shapes the software. A day pass needs a playback screen,
              a payment check and a way to recover when a connection drops. Smog Coders works through all
              three together.
            </p>
          ) : (
            <Link className="text-link" href="/studio">
              Meet the studio
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
