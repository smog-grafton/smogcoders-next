import Link from 'next/link'
import { Globe, LayoutGrid } from 'lucide-react'
import Radio from '@/components/demos/Radio'
import { provider } from '@/lib/provider'
import { Services, Invitation } from '@/components/Content'
import DemoStage from '@/components/demos'
import Founder from '@/components/Founder'

export default async function Home() {
  const projects = await provider.content.projects()
  return (
    <>
      <section className="wrap hero">
        <div className="intro">
          <div className="micro place">
            <Globe />
            Kampala, Uganda
          </div>
          <h1>
            Smog <br />
            Coders<span>.</span>
          </h1>
          <p>A creative studio for graphic design, websites, software and broadcasting.</p>
          <div className="row">
            <Link className="btn" href="#work">
              <LayoutGrid />
              Explore work
            </Link>
            <Link className="text-link" href="/contact">
              Start a project
            </Link>
          </div>
        </div>
        <Radio />
      </section>
      <section className="wrap" id="work">
        <div className="section-title">
          <h2>Selected work</h2>
          <Link className="text-link" href="/work">
            View all work
          </Link>
        </div>
        {projects.slice(0, 3).map((p) => (
          <article className="feature" key={p.slug}>
            <DemoStage demo={p.demo} compact />
            <div className="caption">
              <div>
                <h3>
                  <Link href={'/work/' + p.slug}>{p.name}</Link>
                </h3>
                <p>{p.problem}</p>
              </div>
              <Link className="text-link" href={'/work/' + p.slug}>
                Explore {p.name}
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="wrap catalogue">
        <div className="section-title">
          <h2>Services</h2>
          <Link className="text-link" href="/services">
            All services
          </Link>
        </div>
        <Services />
      </section>
      <Founder />
      <Invitation />
    </>
  )
}
