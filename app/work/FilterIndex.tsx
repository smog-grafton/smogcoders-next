'use client'
import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import type { Discipline } from '@/lib/models'
type Item = { slug: string; disciplines: string[]; content: ReactNode }

export default function FilterIndex({
  groups,
  initial,
  items,
}: {
  groups: Discipline[]
  initial?: string
  items: Item[]
}) {
  const [active, set] = useState(initial)
  useEffect(() => {
    function sync() {
      const selected = new URLSearchParams(location.search).get('discipline')
      set(groups.find((g) => g.id === selected)?.id)
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [groups])
  const links = [{ id: '', name: 'All work' }, ...groups]
  const shown = items.filter((item) => !active || item.disciplines.includes(active))
  return (
    <>
      <nav aria-label="Filter work" className="filters">
        {links.map((d) => (
          <a
            key={d.id}
            aria-current={(active ?? '') === d.id ? 'page' : undefined}
            href={'/work' + (d.id ? '?discipline=' + d.id : '')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
              e.preventDefault()
              if ((active ?? '') !== d.id) {
                history.pushState(null, '', e.currentTarget.href)
                set(d.id || undefined)
              }
            }}
          >
            {d.name}
          </a>
        ))}
      </nav>
      <div className="work-index">{shown.map((item) => item.content)}</div>
      {!shown.length && (
        <p role="status">
          No projects in this selection.{' '}
          <Link className="text-link" href="/work">
            View all work
          </Link>
        </p>
      )}
    </>
  )
}
