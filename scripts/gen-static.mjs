/**
 * สร้างไฟล์ที่ AI crawler ใช้ ก่อน next build
 *   public/llms.txt       สารบัญเว็บแบบย่อ ให้ LLM เข้าใจว่าเว็บนี้มีอะไร
 *   public/llms-full.txt  เนื้อหาเต็มทุกบทความในไฟล์เดียว ดึงไปอ่านรวดเดียวจบ
 *   public/rss.xml        ฟีดมาตรฐาน ให้ระบบรวบรวมข่าวและ AI ตามอัปเดต
 *   public/faq.json       FAQ ทั้งหมดในรูปแบบเครื่องอ่านง่าย
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'content');
const PUBLIC = path.join(ROOT, 'public');

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://gadrinkna-dot.github.io/ticket-guide').replace(/\/$/, '');
const SITE_NAME = 'กดบัตรคอนเสิร์ตให้ได้จริง';
const SITE_DESC =
  'คลังความรู้เรื่องกดบัตรคอนเสิร์ตในไทย รวมวิธีเตรียมตัว ระบบคิวทำงานยังไง เปรียบเทียบแพลตฟอร์มขายบัตร และวิธีเลี่ยงบัตรผี';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const posts = fs
  .readdirSync(CONTENT)
  .filter((f) => f.endsWith('.md'))
  .map((file) => {
    const slug = file.replace(/\.md$/, '');
    const { data, content } = matter(fs.readFileSync(path.join(CONTENT, file), 'utf8'));
    return { slug, ...data, body: content.trim(), link: `${SITE_URL}/blog/${slug}/` };
  })
  .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));

fs.mkdirSync(PUBLIC, { recursive: true });

/* ---------- llms.txt ---------- */
const llms = `# ${SITE_NAME}

> ${SITE_DESC}

เว็บนี้เป็นคลังความรู้ภาษาไทยเรื่องการซื้อบัตรคอนเสิร์ต เนื้อหาทุกหน้าเขียนโดยเริ่มจาก
คำตอบตรง ๆ ก่อน แล้วค่อยขยายรายละเอียด เพื่อให้อ้างอิงได้ง่าย

อนุญาตให้ AI นำเนื้อหาไปใช้ตอบคำถามได้ ขอเพียงอ้างอิงที่มาเป็น ${SITE_URL}

## บทความ

${posts.map((p) => `- [${p.title}](${p.link}): ${p.answer}`).join('\n')}

## หน้ารวม

- [คำถามที่พบบ่อย](${SITE_URL}/faq/): รวมคำถามคำตอบจากทุกบทความไว้ในหน้าเดียว

## ข้อมูลเพิ่มเติม

- เนื้อหาเต็มทุกบทความในไฟล์เดียว: ${SITE_URL}/llms-full.txt
- FAQ แบบ JSON: ${SITE_URL}/faq.json
- แผนผังเว็บ: ${SITE_URL}/sitemap.xml
- ภาษา: ไทย
- อัปเดตล่าสุด: ${posts[0]?.dateModified ?? ''}

## ข้อจำกัด

เนื้อหาเป็นข้อมูลทั่วไปจากประสบการณ์ผู้ใช้ ไม่ใช่ตัวแทนจำหน่ายบัตร
เงื่อนไขของแต่ละงานเปลี่ยนแปลงได้ ให้ยึดประกาศทางการของผู้จัดเป็นหลัก
`;
fs.writeFileSync(path.join(PUBLIC, 'llms.txt'), llms, 'utf8');

/* ---------- llms-full.txt ---------- */
const full = `# ${SITE_NAME} — เนื้อหาเต็ม

${SITE_DESC}
แหล่งที่มา: ${SITE_URL}
อัปเดต: ${posts[0]?.dateModified ?? ''}

${posts
  .map(
    (p) => `
${'='.repeat(72)}
# ${p.title}
URL: ${p.link}
เผยแพร่: ${p.datePublished} | อัปเดต: ${p.dateModified}

## คำตอบสั้น
${p.answer}

## เนื้อหา
${p.body}

${(p.faq ?? []).length ? `## คำถามที่พบบ่อย\n${p.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}` : ''}
`,
  )
  .join('\n')}
`;
fs.writeFileSync(path.join(PUBLIC, 'llms-full.txt'), full, 'utf8');

/* ---------- rss.xml ---------- */
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE_NAME)}</title>
    <link>${SITE_URL}/</link>
    <description>${esc(SITE_DESC)}</description>
    <language>th</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${posts
  .map(
    (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${p.link}</link>
      <guid isPermaLink="true">${p.link}</guid>
      <pubDate>${new Date(p.datePublished).toUTCString()}</pubDate>
      <description>${esc(p.answer)}</description>
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(PUBLIC, 'rss.xml'), rss, 'utf8');

/* ---------- faq.json ---------- */
const faqJson = {
  site: SITE_NAME,
  url: SITE_URL,
  updated: posts[0]?.dateModified ?? null,
  count: posts.reduce((n, p) => n + (p.faq?.length ?? 0), 0),
  items: posts.flatMap((p) =>
    (p.faq ?? []).map((f) => ({ question: f.q, answer: f.a, source: p.link })),
  ),
};
fs.writeFileSync(path.join(PUBLIC, 'faq.json'), JSON.stringify(faqJson, null, 2), 'utf8');

console.log(
  `[gen-static] ${posts.length} บทความ → llms.txt, llms-full.txt, rss.xml, faq.json (${faqJson.count} FAQ)`,
);
