'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, Eye, Layers2 } from 'lucide-react'
import type { Navigation } from '@/lib/models'
import { EnquiryLink } from './EnquiryLink'
import { Brand } from './Brand'

function Views() {
  const [how, setHow] = useState(false)
  useEffect(() => {
    const sync = () => setHow(document.documentElement.dataset.view === 'how')
    sync()
    window.addEventListener('pageshow', sync)
    return () => window.removeEventListener('pageshow', sync)
  }, [])
  function change(next: boolean) {
    const value = next ? 'how' : 'see'
    document.documentElement.dataset.view = value
    try {
      sessionStorage.setItem('studio-view', value)
    } catch {}
    setHow(next)
  }
  return (
    <div className="views" role="group" aria-label="Demonstration view">
      <button aria-pressed={!how} onClick={() => change(false)}>
        <Eye />
        What you see
      </button>
      <button aria-pressed={how} onClick={() => change(true)}>
        <Layers2 />
        How it works
      </button>
    </div>
  )
}
export default function Header({ links }: { links: Navigation[] }) {
  const pathname = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  function close(back = true) {
    if (!dialog.current?.open) return
    dialog.current.close()
    setOpen(false)
    if (history.state?.studioMenu) {
      if (back) history.back()
      else history.replaceState({ ...history.state, studioMenu: false }, '')
    }
    toggle.current?.focus()
  }
  useEffect(() => {
    function pop() {
      close(false)
    }
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [])
  const items = links.map(({ href, label }) => (
    <Link
      href={href}
      key={href}
      aria-current={pathname.startsWith(href) ? 'page' : undefined}
      onClick={() => close(false)}
    >
      {label}
    </Link>
  ))
  return (
    <header>
      <div className="wrap header-in">
        <Link className="logolink" href="/" aria-label="Smog Coders home">
          <Brand />
        </Link>
        <nav className="desktop">{items}</nav>
        <Views />
        <EnquiryLink className="btn orange start">Start a project</EnquiryLink>
        <button
          className="menu"
          ref={toggle}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => {
            history.pushState({ ...history.state, studioMenu: true }, '')
            dialog.current?.showModal()
            setOpen(true)
          }}
        >
          <Menu size={27} />
        </button>
        <dialog
          ref={dialog}
          onCancel={(e) => {
            e.preventDefault()
            close()
          }}
        >
          <div className="wrap">
            <div className="menu-head">
              <Brand />
              <button aria-label="Close menu" onClick={() => close()}>
                <X size={32} />
              </button>
            </div>
            <nav>
              <Link href="/" onClick={() => close(false)}>
                Home
              </Link>
              {items}
              <Link href="/contact" onClick={() => close(false)}>
                Start a project
              </Link>
            </nav>
            <span className="micro">Kampala, Uganda</span>
          </div>
        </dialog>
      </div>
    </header>
  )
}
