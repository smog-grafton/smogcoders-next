'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { serviceOptions } from '@/lib/enquiry'

export function EnquiryLink({
  className,
  service,
  children,
}: {
  className: string
  service?: string
  children: React.ReactNode
}) {
  const path = usePathname()
  const current = service ?? (path.startsWith('/services/') ? path.split('/')[2] : '')
  const [choice, set] = useState({ path: '', value: '' })
  useEffect(() => {
    if (!current || !serviceOptions[current]) return
    function sync() {
      const value = document.querySelector<HTMLElement>('[data-enquiry-option]')?.dataset.enquiryOption
      const next = value && serviceOptions[current].includes(value) ? value : ''
      set((prev) => (prev.path === path && prev.value === next ? prev : { path, value: next }))
    }
    const observer = new MutationObserver(sync)
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['data-enquiry-option'],
      subtree: true,
      childList: true,
    })
    sync()
    return () => observer.disconnect()
  }, [current, path])
  const option = choice.path === path ? choice.value : ''
  return (
    <Link
      className={className}
      href={
        '/contact' +
        (current ? '?service=' + current : '') +
        (option ? '&option=' + encodeURIComponent(option) : '')
      }
    >
      {children}
    </Link>
  )
}
