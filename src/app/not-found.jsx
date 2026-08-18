import Link from 'next/link';

export const metadata = { title: 'ไม่พบหน้านี้', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <h1>ไม่พบหน้านี้</h1>
      <p>ลิงก์อาจเปลี่ยนไปแล้ว หรือพิมพ์ที่อยู่ผิด</p>
      <p><Link href="/">← กลับหน้าแรก</Link></p>
    </>
  );
}
