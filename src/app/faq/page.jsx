import Link from 'next/link';
import { getAllPosts } from '@/lib/posts.js';
import { site } from '@/lib/site.js';
import JsonLd from '@/components/JsonLd.jsx';
import { graph, breadcrumbs, faqPage } from '@/lib/schema.js';

export const metadata = {
  title: 'คำถามที่พบบ่อยเรื่องกดบัตรคอนเสิร์ต',
  description:
    'รวมคำถามที่คนถามบ่อยที่สุดเรื่องการกดบัตรคอนเสิร์ตในไทย พร้อมคำตอบสั้นตรงประเด็น ทั้งเรื่องระบบคิว การจ่ายเงิน และบัตรผี',
  alternates: { canonical: '/faq/' },
};

export default function FaqPage() {
  const posts = getAllPosts();
  const all = posts.flatMap((p) => p.faq.map((f) => ({ ...f, from: p })));

  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbs([
            { name: 'หน้าแรก', path: '/' },
            { name: 'คำถามพบบ่อย', path: '/faq/' },
          ]),
          faqPage(all),
        )}
      />

      <nav aria-label="เส้นทาง" className="crumbs">
        <Link href="/">หน้าแรก</Link> <span aria-hidden="true">›</span> <span>คำถามพบบ่อย</span>
      </nav>

      <h1>คำถามที่พบบ่อยเรื่องกดบัตรคอนเสิร์ต</h1>

      <section className="answer-box">
        <h2>รวมคำถามทั้งหมด {all.length} ข้อ</h2>
        <p>
          คำตอบทั้งหมดในหน้านี้รวบรวมจากบทความใน {site.name} แต่ละข้อตอบตรงประเด็นในย่อหน้าเดียว
          และมีลิงก์ไปยังบทความเต็มสำหรับรายละเอียด
        </p>
      </section>

      <dl className="faq">
        {all.map((f) => (
          <div key={f.q}>
            <dt>{f.q}</dt>
            <dd>
              {f.a}
              <br />
              <Link className="src" href={`/blog/${f.from.slug}/`}>
                อ่านเต็มใน {f.from.title}
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
