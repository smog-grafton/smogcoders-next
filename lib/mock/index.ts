import type { Repository, EnquiryGateway } from '../models'
import { services, projects, disciplines } from './catalogue'

export const mockContent: Repository = {
  async settings() {
    return {
      name: 'Smog Coders',
      location: 'Kampala, Uganda',
      navigation: [
        { label: 'Work', href: '/work' },
        { label: 'Services', href: '/services' },
        { label: 'Studio', href: '/studio' },
      ],
      seo: {
        title: 'Smog Coders — Design, software & broadcasting in Kampala',
        description:
          'A founder-led studio in Kampala, Uganda. Explore identities, websites, apps, radio and live production with Smog Coders.',
      },
    }
  },
  async disciplines() {
    return disciplines
  },
  async services() {
    return services
  },
  async projects() {
    return projects
  },
  async service(slug) {
    return services.find((s) => s.slug === slug)
  },
  async project(slug) {
    return projects.find((p) => p.slug === slug)
  },
}
export const mockGateway: EnquiryGateway = {
  async preview(_, scenario = 'success') {
    await new Promise((resolve) => setTimeout(resolve, 350))
    return scenario === 'failure'
      ? { ok: false, message: 'The preview is unavailable. Your details are still here.' }
      : { ok: true, message: 'Preview ready. Nothing was sent.' }
  },
}
