import { getAllPosts } from '@/lib/posts.js';
import { url } from '@/lib/site.js';

export const dynamic = 'force-static';

export default function sitemap() {
  const posts = getAllPosts();
  return [
    { url: url('/'), lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: url('/faq/'), lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((p) => ({
      url: url(`/blog/${p.slug}/`),
      lastModified: new Date(p.dateModified),
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ];
}
