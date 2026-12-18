import type { ReactNode } from 'react'
export function Options<T extends string>({
  label,
  items,
  value,
  onChange,
}: {
  label: string
  items: readonly T[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div className="options" role="group" aria-label={label}>
      {items.map((item) => (
        <button type="button" key={item} aria-pressed={item === value} onClick={() => onChange(item)}>
          {item}
        </button>
      ))}
    </div>
  )
}
export function Note({ children, detail }: { children: ReactNode; detail: ReactNode }) {
  return (
    <div className="explainer">
      <div className="see">{children}</div>
      <div className="how">{detail}</div>
    </div>
  )
}
