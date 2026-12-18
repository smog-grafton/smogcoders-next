import Link from 'next/link'
import { PageTitle } from '@/components/Content'
export default function NotFound() {
  return (
    <>
      <PageTitle
        name="404"
        copy="That page is off air. Pick up the signal with one of our projects, or tell us what you’re looking for."
      />
      <div className="wrap row lost">
        <Link className="btn" href="/work">
          Explore work
        </Link>
        <Link className="text-link" href="/services">
          Browse services
        </Link>
      </div>
    </>
  )
}
