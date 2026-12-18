import type { Brief, Errors } from './models'
export const serviceOptions: Record<string, string[]> = {
  'fleet-management': ['Boda', 'Car'],
  'online-radio': ['Studio mixer', 'FM studio and encoder', 'Online stream', 'Starting from scratch'],
}
export function validate(brief: Brief, slugs: string[]): Errors {
  const errors: Errors = {}
  if (!brief.name.trim() || brief.name.length > 100) errors.name = 'Enter your name, up to 100 characters.'
  if (brief.method === 'Email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.contact.trim()))
      errors.contact = 'Enter an email address with a domain.'
  } else if (!/^\+?[0-9]{7,15}$/.test(brief.contact.replace(/[()\s-]/g, '')))
    errors.contact = 'Enter a phone number with 7 to 15 digits.'
  if (!slugs.includes(brief.service)) errors.service = 'Choose a service or select “Help me decide”.'
  if (brief.description.trim().length < 10 || brief.description.length > 2000)
    errors.description = 'Describe your project in 10 to 2,000 characters.'
  if (brief.option && !serviceOptions[brief.service]?.includes(brief.option))
    errors.option = 'Choose one of the available options.'
  return errors
}
export function formatBrief(b: Brief, serviceName: string) {
  return [
    'Project brief — ' + serviceName,
    b.option && 'Current setup — ' + b.option,
    'Name — ' + b.name.trim(),
    b.method + ' — ' + b.contact.trim(),
    b.timing && 'Timing — ' + b.timing,
    b.budget && 'Budget — ' + b.budget,
    '\n' + b.description.trim(),
  ]
    .filter(Boolean)
    .join('\n')
}
