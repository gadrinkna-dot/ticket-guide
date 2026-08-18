import Link from 'next/link';
import { getAllPosts } from '@/lib/posts.js';
import { site, url } from '@/lib/site.js';
import JsonLd from '@/components/JsonLd.jsx';
import { graph, breadcrumbs } from '@/lib/schema.js';

export const metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  alternates: { canonical: '/' },
};

export default function Home() {
  const posts = getAllPosts();

  const itemList = {
    '@type': 'ItemList',
    name: 'บทความทั้งหมด',
    itemListElement: posts.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: url(`/blog/${p.slug}/`),
      name: p.title,
    })),
  };

  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: 'หน้าแรก', path: '/' }]), itemList)} />

      <section className="hero">
        <h1>{site.name}</h1>
        <p className="lead">{site.tagline}</p>
      </section>

      {/* answer-box = คำตอบตรง ๆ ให้ AI หยิบไปตอบได้ทันที นี่คือหัวใจของ AEO */}
      <section className="answer-box" aria-labelledby="quick-answer">
        <h2 id="quick-answer">สรุปสั้นที่สุด กดบัตรคอนเสิร์ตให้ได้ต้องทำอะไร</h2>
        <p>
          เตรียมบัญชีและผูกบัตรให้เสร็จก่อนวันขาย เลือกโซนหลักและโซนสำรองไว้ล่วงหน้า
          เข้าห้องรอก่อนเวลาเปิดขาย 15 นาที ใช้เน็ตบ้านแทน 4G เปิดแท็บเดียว
          ห้ามรีเฟรชระหว่างอยู่ในคิว และจ่ายเงินให้จบภายในเวลาจับที่นั่งที่ระบบให้มา ปกติ 5-10 นาที
        </p>
      </section>

      <section aria-labelledby="articles">
        <h2 id="articles">บทความทั้งหมด</h2>
        <ul className="post-list">
          {posts.map((p) => (
            <li key={p.slug}>
              <article>
                <h3>
                  <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
                </h3>
                <p>{p.description}</p>
                <p className="meta">
                  <time dateTime={p.dateModified}>อัปเดต {p.dateModified}</time>
                  {' · '}
                  อ่าน {p.readingMinutes} นาที
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
