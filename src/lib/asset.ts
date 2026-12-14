/** يضيف مسار النشر (مثل /growth-report-2026 على GitHub Pages) إلى ملفات public. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string | null | undefined) => (p && p.startsWith("/") ? BASE_PATH + p : p ?? null);
