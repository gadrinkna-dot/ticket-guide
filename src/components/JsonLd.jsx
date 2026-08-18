// ฝัง structured data ลงหน้าเว็บ — ตัวนี้คือสิ่งที่ Google และ AI crawler อ่านเพื่อเข้าใจว่าหน้านี้คืออะไร
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
