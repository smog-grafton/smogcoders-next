import { notFound } from 'next/navigation'
import Link from 'next/link'
import { provider } from '@/lib/provider'
import { EnquiryLink } from '@/components/EnquiryLink'
import DemoStage from '@/components/demos'
const { content } = provider
type Props = { params: Promise<{ slug: string }> }
export async function generateStaticParams() {
  return (await content.projects()).map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props) {
  return (await content.project((await params).slug))?.seo ?? {}
}
export default async function Page({ params }: Props) {
  const p = await content.project((await params).slug)
  if (!p) notFound()
  const services = (await content.services()).filter((s) => p.services.includes(s.slug))
  return (
    <div className="wrap detail">
      <div className="crumb">
        <Link href="/work">All work</Link> / {p.name}
      </div>
      <div className="detail-lead project-lead">
        <h1>
          {p.name}
          <span>.</span>
        </h1>
        <div>
          <p>{p.problem}</p>
          <p>{p.response}</p>
        </div>
      </div>
      <p className="micro disclaimer">Interactive reconstruction · Illustrative content</p>
      <DemoStage demo={p.demo} />
      <section className="next-step">
        <div>
          <span className="micro">Smog Coders</span>
          <h2>Our contribution</h2>
          <p>{p.contribution}</p>
          <EnquiryLink service={p.services[0]} className="btn orange">
            Start a similar project
          </EnquiryLink>
        </div>
        <div>
          <span className="micro">Related services</span>
          <div className="service-links">
            {services.map((s) => (
              <Link key={s.slug} href={'/services/' + s.slug}>
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
