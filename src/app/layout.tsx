import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import localFont from "next/font/local";
import { meta } from "@/content/report";
import "./globals.css";

// Rubik هو الخط الثانوي المعتمد في دليل الهوية، ويُستخدم عند غياب Neo Sans Arabic.
const rubik = Rubik({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-rubik",
  display: "swap",
});

// Neo Sans Arabic: الخط الأساسي في دليل الهوية، مضمّن مع الموقع حتى يظهر في كل الأجهزة وفي ملف PDF.
const neo = localFont({
  src: [
    { path: "./fonts/NeoSansArabic-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/NeoSansArabic-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/NeoSansArabic-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/NeoSansArabic-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-neo",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${meta.reportTitle} | ${meta.org}`,
  description: "يُعنى قطاع النمو في المركز الوطني لتنمية القطاع غير الربحي بتحفيز نمو المنظمات غير الربحية وتوجيهه نحو الأولويات التنموية، وتعزيز دور الجهات الحكومية في تمكين القطاع غير الربحي، وتطوير المنتجات والخدمات، والارتقاء بتجربة المتعاملين وتعزيز رضاهم، بما يسهم في تعظيم الأثر التنموي للقطاع غير الربحي.",
  robots: { index: false, follow: false }, // نسخة مراجعة
};

export const viewport: Viewport = {
  themeColor: "#145463",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${rubik.variable} ${neo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
