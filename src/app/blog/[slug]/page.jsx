import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getPost } from '@/lib/posts.js';
import { site, url } from '@/lib/site.js';
import JsonLd from '@/components/JsonLd.jsx';
import { graph, blogPosting, breadcrumbs, faqPage, howTo } from '@/lib/schema.js';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: url(path),
      title: post.title,
      description: post.description,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      locale: site.locale,
      siteName: site.name,
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const nodes = [
    blogPosting(post),
    breadcrumbs([
      { name: 'หน้าแรก', path: '/' },
      { name: post.title, path: `/blog/${post.slug}/` },
    ]),
    post.faq.length ? faqPage(post.faq) : null,
    post.steps.length ? howTo(post) : null,
  ];

  return (
    <article>
      <JsonLd data={graph(...nodes)} />

      <nav aria-label="เส้นทาง" className="crumbs">
        <Link href="/">หน้าแรก</Link> <span aria-hidden="true">›</span> <span>{post.title}</span>
      </nav>

      <h1>{post.title}</h1>
      <p className="meta">
        เผยแพร่ <time dateTime={post.datePublished}>{post.datePublished}</time>
        {' · '}
        อัปเดตล่าสุด <time dateTime={post.dateModified}>{post.dateModified}</time>
        {' · '}
        อ่าน {post.readingMinutes} นาที
      </p>

      {/* คำตอบตรง ๆ อยู่บนสุดเสมอ — AI และ featured snippet หยิบส่วนนี้ไปใช้ */}
      <section className="answer-box" aria-labelledby="answer">
        <h2 id="answer">คำตอบสั้น</h2>
        <p>{post.answer}</p>
      </section>

      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

      {post.steps.length > 0 && (
        <section aria-labelledby="steps">
          <h2 id="steps">ขั้นตอนโดยสรุป</h2>
          <ol className="steps">
            {post.steps.map((s) => (
              <li key={s.name}>
                <strong>{s.name}</strong>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {post.faq.length > 0 && (
        <section aria-labelledby="faq">
          <h2 id="faq">คำถามที่พบบ่อย</h2>
          <dl className="faq">
            {post.faq.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <p className="back">
        <Link href="/">← กลับหน้าแรก</Link>
      </p>
    </article>
  );
}
