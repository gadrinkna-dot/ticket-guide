import { site, url } from '@/lib/site.js';

export const dynamic = 'force-static';

// อนุญาต AI crawler ทุกตัวอย่างชัดเจน
// ถ้าไม่ระบุ บางตัวจะถือว่าไม่ได้รับอนุญาตและข้ามเว็บเราไป
export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      ...site.aiCrawlers.map((ua) => ({ userAgent: ua, allow: '/' })),
    ],
    sitemap: url('/sitemap.xml'),
    host: site.url,
  };
}
