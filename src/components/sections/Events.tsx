"use client";

import { useState } from "react";
import { asset } from "@/lib/asset";
import { events } from "@/content/report";
import { usePdfFlow } from "@/lib/pdfFlow";
import { SectionHead } from "../SectionHead";

/** الفعاليات: قائمة بأسماء الفعاليات، وتعرض المختارة صورتيها ووصفها (مثل شرائح البوربوينت). */
export function Events() {
  const [active, setActive] = useState(0);
  const flow = usePdfFlow();
  const shown = flow ? events.items : [events.items[active]];
  return (
    <section id="events" className="scene scene--light events" data-nav-section="events" aria-labelledby="events-title">
      <div className="container events__inner">
        <SectionHead id="events-title" title={events.title} />
        <div className="events__layout">
          {flow ? null : (
            <ol className="events__tabs" role="tablist" aria-label={events.title}>
              {events.items.map((e, i) => (
                <li key={e.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-controls={`event-${e.id}`}
                    className="events__tab"
                    onClick={() => setActive(i)}
                  >
                    <span className="events__tab-num num">{String(i + 1).padStart(2, "0")}</span>
                    {e.name}
                  </button>
                </li>
              ))}
            </ol>
          )}
          <div className="events__panels">
            {shown.map((e) => (
              <article key={e.id} id={`event-${e.id}`} className="events__panel" role={flow ? undefined : "tabpanel"}>
                <div className="events__text">
                  <h3 className="events__name">{e.name}</h3>
                  <p className="events__desc">{e.text}</p>
                </div>
                <div className="events__photos">
                  {e.photos.map((src, j) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={asset(src)!} alt={`${e.name} — صورة ${j + 1}`} loading="lazy" decoding="async" />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
