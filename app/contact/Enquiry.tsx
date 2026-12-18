'use client'
import { useRef, useState } from 'react'
import { Copy } from 'lucide-react'
import { serviceOptions, validate, formatBrief } from '@/lib/enquiry'
import type { Brief, Errors } from '@/lib/models'
import { provider } from '@/lib/provider'

export default function Enquiry({
  services,
  service,
  option,
}: {
  services: { slug: string; name: string }[]
  service: string
  option: string
}) {
  const [brief, update] = useState<Brief>({
    service,
    option,
    method: 'Email',
    contact: '',
    description: '',
    name: '',
    timing: '',
    budget: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [review, setReview] = useState(false),
    [feedback, report] = useState(''),
    [busy, pending] = useState(false),
    [retry, setRetry] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const text = formatBrief(brief, services.find((s) => s.slug === brief.service)?.name ?? '')
  function field(key: keyof Brief) {
    return {
      id: key,
      value: brief[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        update({
          ...brief,
          [key]: e.target.value,
          ...(key === 'service' ? { option: '' } : key === 'method' ? { contact: '' } : {}),
        })
        setErrors({ ...errors, [key]: undefined, ...(key === 'method' ? { contact: undefined } : {}) })
      },
      'aria-invalid': !!errors[key],
      'aria-describedby': errors[key] ? key + '-error' : undefined,
    }
  }
  function message(key: keyof Brief) {
    return (
      errors[key] && (
        <small className="error" id={key + '-error'}>
          {errors[key]}
        </small>
      )
    )
  }
  function changeStep(next: boolean) {
    report('')
    setReview(next)
    setRetry(false)
    requestAnimationFrame(() => {
      panel.current?.focus()
      panel.current?.scrollIntoView({ block: 'start' })
    })
  }
  async function simulate(scenario: 'success' | 'failure') {
    pending(true)
    const response = await provider.enquiries.preview(brief, scenario)
    report(response.message)
    setRetry(!response.ok)
    pending(false)
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      report('Project brief copied. Nothing was sent.')
    } catch {
      report('Copy was blocked. Try again or select the brief above and copy it manually.')
    }
  }
  return (
    <div className="enquiry" ref={panel} tabIndex={-1}>
      <div className="notice">Preview only · Nothing will be sent</div>
      {review ? (
        <section>
          <h2>Review your brief</h2>
          <pre>{text}</pre>
          <div className="row">
            <button className="btn orange" onClick={copy}>
              <Copy /> Copy project brief
            </button>
            <button className="text-link" onClick={() => changeStep(false)}>
              Edit brief
            </button>
          </div>
          {process.env.NODE_ENV === 'development' && (
            <details>
              <summary>Development test</summary>
              <button
                disabled={busy}
                className="text-link"
                onClick={() => simulate(retry ? 'success' : 'failure')}
              >
                {busy ? 'Testing…' : retry ? 'Retry preview' : 'Simulate failure'}
              </button>
            </details>
          )}
          <p role="status">{feedback}</p>
        </section>
      ) : (
        <form
          noValidate
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault()
            const errors = validate(
              brief,
              services.map((s) => s.slug),
            )
            setErrors(errors)
            const first = Object.keys(errors)[0]
            if (first) {
              document.getElementById(first)?.focus()
              return
            }
            changeStep(true)
          }}
        >
          <label>
            Your name
            <input {...field('name')} maxLength={100} required />
            {message('name')}
          </label>
          <div className="pair">
            <label>
              Preferred contact
              <select {...field('method')}>
                {['Email', 'Phone', 'WhatsApp'].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>
            <label>
              {brief.method === 'Email' ? 'Email address' : brief.method + ' number'}
              <input
                {...field('contact')}
                type={brief.method === 'Email' ? 'email' : 'tel'}
                maxLength={254}
                required
              />
              {message('contact')}
            </label>
          </div>
          <label>
            Service
            <select {...field('service')} required>
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
            {message('service')}
          </label>
          {serviceOptions[brief.service] && (
            <label>
              {brief.service === 'online-radio' ? 'Existing station setup' : 'Vehicle type'}
              <select {...field('option')}>
                <option value="">To be confirmed</option>
                {serviceOptions[brief.service].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              {message('option')}
            </label>
          )}
          <label>
            What would you like to make?
            <textarea {...field('description')} required rows={4} maxLength={2000} />
            {message('description')}
          </label>
          <div className="pair">
            <label>
              Timing (optional)
              <input {...field('timing')} maxLength={100} />
            </label>
            <label>
              Budget (optional)
              <input {...field('budget')} maxLength={100} />
            </label>
          </div>
          <button className="btn" type="submit">
            Review project brief
          </button>
        </form>
      )}
    </div>
  )
}
