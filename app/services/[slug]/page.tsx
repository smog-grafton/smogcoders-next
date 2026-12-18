import { notFound } from 'next/navigation'
import Link from 'next/link'
import { provider } from '@/lib/provider'
import { EnquiryLink } from '@/components/EnquiryLink'
import DemoStage from '@/components/demos'
const { content } = provider
type Props = { params: Promise<{ slug: string }> }
export async function generateStaticParams() {
  return (await content.services()).map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  return (await content.service((await params).slug))?.seo ?? {}
}
export default async function Page({ params }: Props) {
  const s = await content.service((await params).slug)
  if (!s) notFound()
  const related = (await content.projects()).filter((p) => p.services.includes(s.slug))

  return (
    <div className="wrap detail" data-service={s.demo}>
      <div className="crumb">
        <Link href="/services">Services</Link> / {s.name}
      </div>
      <div className="detail-lead">
        <h1>{s.headline}</h1>
        <div>
          <p>{s.offer}</p>
          <div className="row">
            <a className="btn" href="#demo">
              {s.demo === 'radio' ? 'Try the mixer' : 'Try the demo'}
            </a>
            <EnquiryLink className="text-link" service={s.slug}>
              {s.action}
            </EnquiryLink>
          </div>
        </div>
      </div>
      <section id="demo">
        <div className="guide">
          <h2>{s.name}</h2>
          <p>{s.guide}</p>
        </div>
        <DemoStage demo={s.demo} />
      </section>
      <section className="next-step">
        <div>
          <span className="micro">Getting started</span>
          <h2>What we’ll need</h2>
          <p>{s.provide}</p>
          <EnquiryLink className="btn orange" service={s.slug}>
            {s.action}
          </EnquiryLink>
        </div>
        <div>
          <span className="micro">{related.length ? 'Related work' : 'More services'}</span>
          <div className="service-links">
            {related.length
              ? related.map((p) => (
                  <Link key={p.slug} href={'/work/' + p.slug}>
                    {p.name}
                  </Link>
                ))
              : (await content.services())
                  .filter((t) => t.discipline === s.discipline && t.slug !== s.slug)
                  .map((t) => (
                    <Link key={t.slug} href={'/services/' + t.slug}>
                      {t.name}
                    </Link>
                  ))}
            <Link href="/services">All services</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
