import { Postmark } from '@/components/Postmark'
import { provider } from '@/lib/provider'
import { serviceOptions } from '@/lib/enquiry'
import Enquiry from './Enquiry'
export const metadata = {
  title: 'Start a project',
  description: 'Prepare and copy a project brief for Smog Coders. Your preview stays on this device.',
}
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; option?: string }>
}) {
  const services = (await provider.content.services()).map(({ slug, name }) => ({ slug, name }))
  const studio = await provider.content.settings()
  const query = await searchParams
  const service = services.find((s) => s.slug === query.service)?.slug ?? ''
  const option = serviceOptions[service]?.find((o) => o === query.option) ?? ''
  return (
    <section className="wrap contact">
      <div>
        <span className="micro">Project enquiry</span>
        <h1>
          Start a <br />
          project<span>.</span>
        </h1>
        <p>Tell us what you have in mind. Review your brief and copy it to use in your own message.</p>
        <Postmark />
        {studio.email && <a href={'mailto:' + studio.email}>{studio.email}</a>}
        {studio.phone && <a href={'tel:' + studio.phone}>{studio.phone}</a>}
      </div>
      <Enquiry
        key={service + option}
        services={[...services, { slug: 'undecided', name: 'Help me decide' }]}
        service={service}
        option={option}
      />
    </section>
  )
}
