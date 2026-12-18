import Link from 'next/link'
import { provider } from '@/lib/provider'
import { Brand } from './Brand'
import { Invite, ServiceIndex } from './Index'
export async function Services() {
  const { content } = provider
  return <ServiceIndex disciplines={await content.disciplines()} services={await content.services()} />
}
export async function Invitation() {
  return <Invite services={await provider.content.services()} />
}
export async function Footer() {
  const settings = await provider.content.settings()
  return (
    <footer className="wrap">
      <Link href="/">
        <Brand />
      </Link>
      <nav>
        {settings.navigation.map((n) => (
          <Link key={n.href} href={n.href}>
            {n.label}
          </Link>
        ))}
        <Link href="/contact">Contact</Link>
      </nav>
      <span className="micro">{settings.location}</span>
    </footer>
  )
}
export function PageTitle({ name, copy }: { name: string; copy: string }) {
  return (
    <div className="page-title wrap">
      <h1>
        {name}
        <span>.</span>
      </h1>
      <p>{copy}</p>
    </div>
  )
}
