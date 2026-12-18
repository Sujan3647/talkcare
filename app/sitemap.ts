import type { MetadataRoute } from 'next';
import { site } from '../lib/site';
import { services } from '../lib/services';
import { articles } from '../lib/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/about', '/services', '/appointment', '/contact', '/blog', '/faq', '/privacy', '/terms',
    ...services.map((s) => `/services/${s.slug}`), ...articles.map((a) => `/blog/${a.slug}`)];
  return paths.map((p) => ({ url: site.url + p, changeFrequency: 'monthly', priority: p === '' ? 1 : p === '/appointment' ? 0.9 : 0.7 }));
}
