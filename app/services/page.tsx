import { Services, Invitation, PageTitle } from '@/components/Content'
export const metadata = {
  title: 'Services',
  description:
    'Explore six studio disciplines and try the design, software, radio, music, infrastructure and mobility services.',
}
export default function Page() {
  return (
    <>
      <PageTitle
        name="Services"
        copy="Choose a discipline to see what we deliver. Each service has a working example you can try."
      />
      <div className="wrap catalogue">
        <Services />
      </div>
      <Invitation />
    </>
  )
}
