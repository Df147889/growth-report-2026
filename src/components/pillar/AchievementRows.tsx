"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import type { Achievement } from "@/content/types";
import { IconPlus } from "../Icons";
import { Media } from "../Media";
import { Reveal } from "../motion";
import { SectionHead } from "../SectionHead";

function Row({ a, delay }: { a: Achievement; delay: number }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <Reveal as="li" className="ach" delay={delay}>
      <h3 style={{ margin: 0, fontSize: "inherit" }}>
        <button
          type="button"
          className="ach__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="ach__figure">{a.figure}</span>
          <span className="ach__head">
            <span className="ach__title">{a.title}</span>
            <span className="ach__dept">الإدارة: {a.department}</span>
          </span>
          <span className="ach__icon" aria-hidden="true">
            <IconPlus width={20} height={20} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            className="ach__panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ach__details">
              <section>
                <h4 className="ach__label">ما الذي تم</h4>
                <p>{a.whatWasDone}</p>
              </section>
              <section>
                <h4 className="ach__label">النتيجة</h4>
                <p>{a.result}</p>
              </section>
              {a.media ? <Media id={a.media} sizes="400px" /> : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Reveal>
  );
}

export function AchievementRows({
  items,
  sectionId,
  pillarName,
}: {
  items: Achievement[];
  sectionId: string;
  pillarName: string;
}) {
  return (
    <section id={sectionId} className="scene scene--light achievements" aria-labelledby={`${sectionId}-title`}>
      <div className="container">
        <SectionHead id={`${sectionId}-title`} kicker={pillarName} title="أبرز المنجزات" />
        <ul className="ach-list">
          {items.map((a, i) => (
            <Row key={a.id} a={a} delay={i * 0.08} />
          ))}
        </ul>
      </div>
    </section>
  );
}
