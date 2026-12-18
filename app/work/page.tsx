import FilterIndex from './FilterIndex'
import { provider } from '@/lib/provider'
import { PageTitle, Invitation } from '@/components/Content'
import Link from 'next/link'
import { Print } from '@/components/Prints'
import { Scene } from '@/components/Scene'
import { Plate } from '@/components/Index'
export const metadata = {
  title: 'Work',
  description: 'Seven interactive studies from Smog Coders, including NaraBox TV, StudioPass and Zuri Ride.',
}
export default async function Work({ searchParams }: { searchParams: Promise<{ discipline?: string }> }) {
  const { content } = provider
  const services = await content.services(),
    projects = await content.projects(),
    disciplines = await content.disciplines()
  const filters = disciplines.filter((d) =>
    services.some((s) => s.discipline === d.id && projects.some((p) => p.services.includes(s.slug))),
  )
  const current = (await searchParams).discipline
  const active = filters.find((d) => d.id === current)?.id
  return (
    <>
      <PageTitle
        name="Work"
        copy="Seven interactive studies. Explore the brief, try the interface and look inside the decisions. All screens are illustrative reconstructions."
      />
      <div className="wrap">
        <FilterIndex
          groups={filters}
          initial={active}
          items={projects.map((p) => ({
            slug: p.slug,
            disciplines: services.filter((s) => p.services.includes(s.slug)).map((s) => s.discipline),
            content: (
              <Link key={p.slug} id={p.slug} href={'/work/' + p.slug}>
                <div className={'thumbnail ' + p.demo}>
                  {p.demo === 'gallery' ? (
                    <Print />
                  ) : p.demo === 'payment' || p.demo === 'ministry' ? (
                    <Scene variant={p.demo === 'payment' ? 0 : p.demo === 'ministry' ? 1 : 2} />
                  ) : p.demo === 'requests' ? (
                    <Plate id="audio" />
                  ) : p.demo === 'fleet' ? (
                    <Plate id="mobility" />
                  ) : (
                    <b aria-hidden="true">{p.demo === 'finance' ? 'Tydy.' : 'Cc'}</b>
                  )}
                </div>
                <h2>{p.name}</h2>
                <p>{p.problem}</p>
              </Link>
            ),
          }))}
        />
      </div>
      <Invitation />
    </>
  )
}
