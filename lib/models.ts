export type DisciplineId = 'design' | 'software' | 'broadcast' | 'audio' | 'infrastructure' | 'mobility'
export type Demo =
  | 'identity'
  | 'artwork'
  | 'responsive'
  | 'editor'
  | 'payment'
  | 'apps'
  | 'release'
  | 'radio'
  | 'live'
  | 'track'
  | 'cloud'
  | 'network'
  | 'fleet'
  | 'requests'
  | 'reader'
  | 'finance'
  | 'ministry'
  | 'gallery'
export type Navigation = { label: string; href: string }
export type Media = { src: string; alt: string; width: number; height: number }
export type SEO = { title: string; description: string; image?: Media }
export type Settings = {
  name: string
  location: string
  navigation: Navigation[]
  seo: SEO
  email?: string
  phone?: string
}
export type Discipline = { id: DisciplineId; name: string; summary: string }
export type Service = {
  slug: string
  discipline: DisciplineId
  name: string
  headline: string
  offer: string
  provide: string
  guide: string
  action: string
  demo: Demo
  seo: SEO
}
export type Project = {
  slug: string
  name: string
  problem: string
  response: string
  contribution: string
  services: string[]
  demo: Demo
  seo: SEO
}
export type Brief = {
  name: string
  method: 'Email' | 'Phone' | 'WhatsApp'
  contact: string
  service: string
  description: string
  timing: string
  budget: string
  option: string
}
export type Errors = Partial<Record<keyof Brief, string>>
export type EnquiryGateway = {
  preview: (brief: Brief, scenario?: 'failure' | 'success') => Promise<{ ok: boolean; message: string }>
}
export interface Repository {
  settings(): Promise<Settings>
  disciplines(): Promise<Discipline[]>
  services(): Promise<Service[]>
  projects(): Promise<Project[]>
  service(slug: string): Promise<Service | undefined>
  project(slug: string): Promise<Project | undefined>
}
