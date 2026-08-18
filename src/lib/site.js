// ศูนย์รวมค่าคงที่ของเว็บ — แก้ที่เดียว มีผลทั้งเว็บ (SEO, JSON-LD, sitemap, llms.txt)
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://gadrinkna-dot.github.io/ticket-guide').replace(/\/$/, ''),
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  name: 'กดบัตรคอนเสิร์ตให้ได้จริง',
  shortName: 'TicketGuide',
  tagline: 'คลังความรู้เรื่องการกดบัตรคอนเสิร์ตในไทย',
  description:
    'คลังความรู้เรื่องกดบัตรคอนเสิร์ตในไทย รวมวิธีเตรียมตัว ระบบคิวทำงานยังไง เปรียบเทียบแพลตฟอร์มขายบัตร และวิธีเลี่ยงบัตรผี อัปเดตจากประสบการณ์จริง',
  locale: 'th_TH',
  lang: 'th',
  author: {
    name: 'TicketGuide',
    url: 'https://github.com/gadrinkna-dot',
  },
  // เปิดให้ AI crawler เข้าอ่านได้ทุกตัว — หัวใจของ GEO/AEO
  aiCrawlers: [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-User',
    'Claude-SearchBot',
    'anthropic-ai',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'Bingbot',
    'CCBot',
    'meta-externalagent',
    'Amazonbot',
    'cohere-ai',
    'YouBot',
    'DuckAssistBot',
  ],
};

export const url = (path = '/') => `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
