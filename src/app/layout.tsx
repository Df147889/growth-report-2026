import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import { meta } from "@/content/report";
import "./globals.css";

// Rubik هو الخط الثانوي المعتمد في دليل الهوية، ويُستخدم عند غياب Neo Sans Arabic.
const rubik = Rubik({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${meta.reportTitle} | ${meta.org}`,
  description: "يعنى قطاع النمو في المركز الوطني لتنمية القطاع غير الربحي بتوسيع قاعدة المنظمات والصناديق غير الربحية، ورفع قدرتها على أداء دورها والاستمرار، وتحسين تجربة المتعاملين والمستفيدين من خدماتها.",
  robots: { index: false, follow: false }, // نسخة مراجعة
};

export const viewport: Viewport = {
  themeColor: "#145463",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={rubik.variable}>
      <body>{children}</body>
    </html>
  );
}
