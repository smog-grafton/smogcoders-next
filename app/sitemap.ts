import type { MetadataRoute } from 'next'
import { provider } from '@/lib/provider'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { content } = provider
  const paths = [
    '',
    '/work',
    '/services',
    '/studio',
    '/contact',
    ...(await content.services()).map((s) => '/services/' + s.slug),
    ...(await content.projects()).map((p) => '/work/' + p.slug),
  ]
  return paths.map((path) => ({ url: 'https://smogcoders.com' + path }))
}
