"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { events } from "@/content/report";
import { usePdfFlow } from "@/lib/pdfFlow";

type EventItem = (typeof events.items)[number] & { split?: boolean; focus?: string };
const items = events.items as EventItem[];

/**
 * الفعاليات بأسلوب شرائح البوربوينت: صورة كاملة، واسم الفعالية كبيرًا على اليمين ووصفها على اليسار،
 * وأسماء الفعاليات في شريط أسفل الصورة للتنقل بينها. صورتا كل فعالية تتبادلان تلقائيًا.
 */
export function Events() {
  const flow = usePdfFlow();
  const [active, setActive] = useState(0);
  const [photo, setPhoto] = useState(0);

  // تبديل صورتي الفعالية كل 5 ثوانٍ، ويبدأ من الأولى عند تغيير الفعالية
  useEffect(() => {
    setPhoto(0);
    if (flow || items[active].split || items[active].photos.length < 2) return;
    const t = window.setInterval(() => setPhoto((p) => (p + 1) % 2), 5000);
    return () => window.clearInterval(t);
  }, [active, flow]);

  return (
    <section id="events" className="events" data-nav-section="events" aria-label={events.title}>
      {flow ? (
        <div className="events__flow">
          {items.map((e, i) => (
            <EventStage key={e.id} e={e} eager={i === 0} split={e.photos.length > 1} photo={0} />
          ))}
        </div>
      ) : (
        <EventStage e={items[active]} eager split={!!items[active].split} photo={photo} active={active} onSelect={setActive} />
      )}
    </section>
  );
}

function EventStage({
  e,
  eager,
  split,
  photo,
  active,
  onSelect,
}: {
  e: EventItem;
  eager: boolean;
  split: boolean;
  photo: number;
  active?: number;
  onSelect?: (i: number) => void;
}) {
  const withTabs = !!onSelect;
  return (
    <article className="evstage" id={`event-${e.id}`} role={withTabs ? "tabpanel" : undefined} aria-labelledby={`event-${e.id}-name`}>
      <div className={`evstage__photos ${split ? "is-split" : ""}`}>
        {e.photos.map((src, j) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={asset(src)!}
            alt={`${e.name} — صورة ${j + 1}`}
            className={split || j === photo ? "is-on" : ""}
            style={e.focus ? { objectPosition: e.focus } : undefined}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
      </div>
      <div className="evstage__shade" aria-hidden="true" />
      {/* بحجم عنوان «ركائز قطاع النمو» نفسه */}
      <h2 className="shead__title evstage__kicker">{events.title}</h2>
      <div className="evstage__body">
        <h3 id={`event-${e.id}-name`} className="evstage__name">
          {e.name}
        </h3>
        <p className="evstage__desc">{e.text}</p>
      </div>
      {withTabs ? (
        <ol className="evstage__tabs" role="tablist" aria-label={events.title}>
          {items.map((t, k) => (
            <li key={t.id}>
              <button
                type="button"
                role="tab"
                aria-selected={k === active}
                aria-controls={`event-${t.id}`}
                className="evstage__tab"
                onClick={() => onSelect(k)}
              >
                {t.name}
              </button>
            </li>
          ))}
        </ol>
      ) : null}
    </article>
  );
}
