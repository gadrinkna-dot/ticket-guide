import { site, url } from './site.js';

export const organization = () => ({
  '@type': 'Organization',
  '@id': url('/#organization'),
  name: site.name,
  url: url('/'),
  description: site.description,
  sameAs: [site.author.url],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': url('/#website'),
  url: url('/'),
  name: site.name,
  description: site.description,
  inLanguage: site.lang,
  publisher: { '@id': url('/#organization') },
});

export const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: url(it.path),
  })),
});

export const faqPage = (faq) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const howTo = (post) => ({
  '@type': 'HowTo',
  name: post.title,
  description: post.answer,
  totalTime: 'PT15M',
  step: post.steps.map((s, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: s.name,
    text: s.text,
  })),
});

export const blogPosting = (post) => ({
  '@type': 'BlogPosting',
  '@id': url(`/blog/${post.slug}/#article`),
  headline: post.title,
  description: post.description,
  abstract: post.answer,
  keywords: post.keywords.join(', '),
  inLanguage: site.lang,
  datePublished: post.datePublished,
  dateModified: post.dateModified,
  wordCount: post.markdown.split(/\s+/).length,
  mainEntityOfPage: { '@type': 'WebPage', '@id': url(`/blog/${post.slug}/`) },
  author: { '@type': 'Organization', name: site.author.name, url: site.author.url },
  publisher: { '@id': url('/#organization') },
  isAccessibleForFree: true,
  // Speakable = บอก voice assistant ว่าอ่านส่วนไหนออกเสียงได้
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['.answer-box', 'h1'],
  },
});

/** รวมทุก schema ไว้ใน @graph เดียว — วิธีที่สะอาดที่สุดสำหรับ crawler */
export const graph = (...nodes) => ({
  '@context': 'https://schema.org',
  '@graph': nodes.filter(Boolean),
});
