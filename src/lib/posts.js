import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const CONTENT_DIR = path.join(process.cwd(), 'content');

marked.setOptions({ gfm: true, breaks: false });

/** อ่านไฟล์ .md ทุกอันใน content/ แล้วคืนเป็น array เรียงใหม่สุดก่อน */
export function getAllPosts() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
      const { data, content } = matter(raw);
      return {
        slug,
        title: data.title ?? slug,
        description: data.description ?? '',
        // answer = คำตอบตรง ๆ 1-3 ประโยค สำหรับ AEO ให้ AI หยิบไปตอบได้เลย
        answer: data.answer ?? data.description ?? '',
        keywords: data.keywords ?? [],
        datePublished: data.datePublished ?? '2026-08-18',
        dateModified: data.dateModified ?? data.datePublished ?? '2026-08-18',
        readingMinutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
        faq: data.faq ?? [],
        steps: data.steps ?? [],
        markdown: content,
        html: marked.parse(content),
      };
    })
    .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
}

export function getPost(slug) {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}

export function getAllFaq() {
  return getAllPosts().flatMap((p) => p.faq);
}
