'use client'
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="wrap lost">
      <h1>We couldn’t load this page.</h1>
      <button className="btn" onClick={retry}>
        Try again
      </button>
    </div>
  )
}
