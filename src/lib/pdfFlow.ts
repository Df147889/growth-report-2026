"use client";

import { useEffect, useState } from "react";

/**
 * وضع تصدير PDF (‎/report/?pdf‎): الصفحة نفسها، لكن كل الركائز مفتوحة وبطاقات قصص النجاح
 * تحت بعضها في تسلسل متصل. لا يظهر للزائر العادي.
 */
export function usePdfFlow(): boolean {
  const [flow, setFlow] = useState(false);
  useEffect(() => {
    const on = new URLSearchParams(window.location.search).has("pdf");
    if (on) document.documentElement.classList.add("pdf-flow");
    setFlow(on);
  }, []);
  return flow;
}
