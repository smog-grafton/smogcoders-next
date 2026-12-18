import { Invitation, PageTitle } from '@/components/Content'
import Founder from '@/components/Founder'
import Link from 'next/link'
export const metadata = {
  title: 'Studio',
  description: 'Meet Mulinda Akiibu, the founder of Smog Coders in Kampala, Uganda.',
}
export default function Studio() {
  return (
    <>
      <PageTitle
        name="The studio"
        copy="Smog Coders is a founder-led design and technology studio in Kampala, Uganda."
      />
      <Founder full />
      <div className="wrap studio-note">
        <h2>From the first sketch to the studio desk.</h2>
        <div>
          <p>
            A new station might begin with its name and logo. The same identity has to work on a small player,
            in a presenter’s jingle and on the wall behind a camera.
          </p>
          <p>
            Bring the part you’re working on. We’ll map the equipment, content and software it needs to fit
            alongside.
          </p>
          <Link className="text-link" href="/services/online-radio">
            Try the broadcast desk
          </Link>
        </div>
      </div>
      <Invitation />
    </>
  )
}
