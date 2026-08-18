import './globals.css';
import Link from 'next/link';
import { site, url } from '@/lib/site.js';
import JsonLd from '@/components/JsonLd.jsx';
import { graph, organization, website } from '@/lib/schema.js';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
  publisher: site.author.name,
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': `${site.url}/rss.xml` },
  },
  openGraph: {
    type: 'website',
    locale: site.locale,
    url: url('/'),
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
  },
  // บอก crawler ว่าเอาเนื้อหาไปแสดงได้เต็มที่ — สำคัญมากสำหรับ AEO
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  category: 'guide',
};

export const viewport = { themeColor: '#0f172a' };

export default function RootLayout({ children }) {
  return (
    <html lang={site.lang}>
      <head>
        <link rel="alternate" type="application/rss+xml" title={site.name} href={`${site.basePath}/rss.xml`} />
        <link rel="llms" href={`${site.basePath}/llms.txt`} />
        <JsonLd data={graph(organization(), website())} />
      </head>
      <body>
        <a href="#main" className="skip">ข้ามไปเนื้อหา</a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="brand">{site.name}</Link>
            <nav aria-label="เมนูหลัก">
              <Link href="/">หน้าแรก</Link>
              <Link href="/faq/">คำถามพบบ่อย</Link>
            </nav>
          </div>
        </header>
        <main id="main" className="wrap">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>{site.name} — {site.tagline}</p>
            <p className="muted">
              เนื้อหาเป็นข้อมูลทั่วไปจากประสบการณ์ผู้ใช้ ไม่ใช่ตัวแทนจำหน่ายบัตร
              เงื่อนไขแต่ละงานให้ยึดตามประกาศทางการของผู้จัด
            </p>
            <p className="muted">
              <a href={`${site.basePath}/llms.txt`}>llms.txt</a>
              {' · '}
              <a href={`${site.basePath}/rss.xml`}>RSS</a>
              {' · '}
              <a href={`${site.basePath}/sitemap.xml`}>Sitemap</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
