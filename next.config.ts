import type { NextConfig } from "next";

/** عند النشر على GitHub Pages: تصدير ثابت مع مسار المستودع. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;
const pages = process.env.PAGES_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // رقم النسخة: يُضاف لرابط التقرير داخل الإطار حتى يُحمَّل أحدث نشر بدل النسخة المحفوظة في المتصفح
  env: { NEXT_PUBLIC_BUILD_ID: String(Date.now()) },
  ...(pages ? { output: "export" as const, basePath, trailingSlash: true } : {}),
  images: pages ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
