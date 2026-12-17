"use client";

import { useEffect, useRef, useState } from "react";

/** مقاس الصفحة الثابت الذي صُمّم عليه التقرير (16:9). */
const W = 1440;
const H = 810;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * يعرض التقرير داخل إطار بمقاس ثابت، ثم يكبّره أو يصغّره كاملًا ليناسب الشاشة
 * دون أن يتغيّر ترتيب المحتوى (مثل ملف PDF تفاعلي).
 */
export function FixedStage() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0);
  // الجوال بالطول: التقرير بعرض الشاشة كاملًا (تصميمه المتجاوب) بدل تصغير الصفحة الثابتة
  const [mobile, setMobile] = useState(false);
  // رابط قسم معيّن (#...) يُمرَّر إلى التقرير داخل الإطار
  const [src, setSrc] = useState<string>();
  useEffect(() => setSrc(`${BASE}/report/?v=${process.env.NEXT_PUBLIC_BUILD_ID ?? ""}${window.location.hash}`), []);

  useEffect(() => {
    const fit = () => {
      setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
      setMobile(window.innerWidth < 760 && window.innerHeight > window.innerWidth);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // التمرير فوق الهوامش الداكنة يحرّك التقرير نفسه
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const win = frame.current?.contentWindow;
      if (!win) return;
      e.preventDefault();
      win.scrollBy({ top: e.deltaY, left: 0 });
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  // داخل العرض الثابت لا نحتاج شريط التمرير: التنقل بالأسهم أو بالتمرير
  const onLoad = () => {
    const win = frame.current?.contentWindow;
    const doc = frame.current?.contentDocument;
    if (doc && !doc.getElementById("fixed-stage-style")) {
      const st = doc.createElement("style");
      st.id = "fixed-stage-style";
      st.textContent = "html,body{scrollbar-width:none;-ms-overflow-style:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none;width:0;height:0}";
      doc.head.appendChild(st);
    }
    win?.focus();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#202B45",
        overflow: "hidden",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div style={mobile ? { position: "absolute", inset: 0 } : { width: W * scale, height: H * scale, position: "relative", visibility: scale ? "visible" : "hidden" }}>
        {src ? (
        <iframe
          ref={frame}
          src={src}
          title="التقرير السنوي لقطاع النمو 2026"
          onLoad={onLoad}
          style={mobile ? { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, background: "#fff" } : {
            position: "absolute",
            top: 0,
            right: 0,
            width: W,
            height: H,
            border: 0,
            transform: `scale(${scale})`,
            transformOrigin: "top right",
            background: "#fff",
          }}
        />
        ) : null}
      </div>
    </div>
  );
}
