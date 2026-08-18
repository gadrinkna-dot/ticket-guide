# กดบัตรคอนเสิร์ตให้ได้จริง

คลังความรู้ภาษาไทยเรื่องการซื้อบัตรคอนเสิร์ต สร้างด้วย Next.js (static export) และออกแบบมาเพื่อ **SEO + GEO + AEO** โดยเฉพาะ — คือให้ทั้ง Google และ AI (ChatGPT, Claude, Perplexity, Gemini) ดึงเนื้อหาไปตอบคำถามผู้ใช้แล้วอ้างอิงกลับมาที่เว็บนี้

## เขียนบทความใหม่

สร้างไฟล์ `.md` ในโฟลเดอร์ `content/` เท่านั้น ที่เหลือระบบจัดการให้เอง — หน้าเว็บ, sitemap, RSS, llms.txt, JSON-LD สร้างอัตโนมัติทั้งหมด

```markdown
---
title: "หัวข้อบทความ"
description: "สรุป 1-2 ประโยคสำหรับ meta description"
answer: "คำตอบตรง ๆ 2-4 ประโยค นี่คือส่วนที่ AI จะหยิบไปตอบ เขียนให้จบในตัวเอง"
keywords: [คำค้น1, คำค้น2]
datePublished: "2026-08-18"
dateModified: "2026-08-18"
steps:                      # ไม่บังคับ ใส่แล้วได้ HowTo schema
  - name: "ชื่อขั้นตอน"
    text: "รายละเอียด"
faq:                        # ไม่บังคับ ใส่แล้วได้ FAQPage schema
  - q: "คำถาม"
    a: "คำตอบจบในย่อหน้าเดียว"
---

เนื้อหา markdown ปกติ
```

**กติกาสำคัญ:** `answer` ต้องอ่านแล้วเข้าใจได้โดยไม่ต้องดูบริบทอื่น เพราะ AI จะยกไปทั้งก้อน

## รันในเครื่อง

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # สร้างไฟล์ static ที่ out/
```

## สิ่งที่ใส่ไว้ให้แล้ว

### SEO พื้นฐาน

- Metadata API ครบ — title template, canonical, OpenGraph, Twitter card
- `sitemap.xml` และ `robots.txt` สร้างอัตโนมัติจากเนื้อหา
- `max-snippet:-1` และ `max-image-preview:large` เปิดให้แสดงเนื้อหาได้เต็มที่
- HTML แบบ semantic, heading เรียงถูกลำดับ, static export โหลดเร็ว

### GEO (Generative Engine Optimization)

- `robots.txt` ระบุอนุญาต AI crawler รายตัว 18 ตัว (GPTBot, ClaudeBot, PerplexityBot, Google-Extended ฯลฯ) — ถ้าไม่ระบุ บางตัวจะข้ามเว็บไป
- `llms.txt` — สารบัญเว็บที่ LLM อ่านเข้าใจ พร้อมคำตอบย่อของทุกบทความ
- `llms-full.txt` — เนื้อหาเต็มทุกบทความในไฟล์เดียว ดึงรอบเดียวจบ
- `faq.json` — FAQ ทั้งหมดในรูปแบบเครื่องอ่านง่าย
- RSS feed สำหรับระบบที่ตามอัปเดต

### AEO (Answer Engine Optimization)

- ทุกหน้ามีกล่อง **คำตอบสั้น** อยู่บนสุด ก่อนเนื้อหายาว
- JSON-LD `@graph` รวม Organization, WebSite, BlogPosting, BreadcrumbList, FAQPage, HowTo
- `speakable` schema ระบุส่วนที่ voice assistant อ่านออกเสียงได้
- หน้า `/faq/` รวมคำถามทุกข้อไว้ที่เดียว
- `dateModified` ทุกบทความ — AI ให้น้ำหนักเนื้อหาที่อัปเดตล่าสุด

## Deploy

**ดับเบิลคลิกไฟล์ `อัปเดตเว็บ.bat`** เท่านั้น — มันจะ build, push โค้ด, และอัปโหลดเว็บขึ้นออนไลน์ให้ครบในคลิกเดียว

เว็บออนไลน์: https://gadrinkna-dot.github.io/ticket-guide/

เบื้องหลังคือ push ไฟล์ในโฟลเดอร์ `out/` ไปที่ branch `gh-pages` แล้ว GitHub Pages เสิร์ฟจาก branch นั้น
(ไม่ได้ใช้ GitHub Actions เพราะต้องขอสิทธิ์ `workflow` เพิ่ม ซึ่งไม่จำเป็น)

## ใช้โดเมนของตัวเอง

1. เพิ่มไฟล์ `public/CNAME` ใส่ชื่อโดเมน เช่น `ticketguide.com`
2. ตั้ง DNS ชี้มาที่ GitHub Pages
3. ในไฟล์ `อัปเดตเว็บ.bat` เปลี่ยน `NEXT_PUBLIC_BASE_PATH` เป็นค่าว่าง และ `NEXT_PUBLIC_SITE_URL` เป็นโดเมนใหม่

## หลัง deploy ควรทำ

1. ส่ง `sitemap.xml` เข้า Google Search Console และ Bing Webmaster Tools
2. เช็ก structured data ด้วย Google Rich Results Test
3. ลองถาม ChatGPT / Claude / Perplexity ด้วยคำถามที่บทความตอบไว้ แล้วดูว่าอ้างอิงเว็บเราหรือยัง (ปกติใช้เวลาหลายสัปดาห์กว่าจะถูก index)
4. อัปเดต `dateModified` ทุกครั้งที่แก้เนื้อหา
