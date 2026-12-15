"use client";

import { asset } from "@/lib/asset";
import { motion } from "motion/react";
import { cover } from "@/content/report";
import { IconArrowDown, IconDownload } from "../Icons";
import { Media } from "../Media";

const ease = [0.22, 1, 0.36, 1] as const;

export function Cover() {
  return (
    <header id="cover" className="cover" data-nav-section="cover" aria-labelledby="cover-title">
      <motion.div
        className="cover__media"
        initial={{ scale: 1.08, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <Media id={cover.media} priority sizes="100vw" showTempBadge={false} tone="dark" />
      </motion.div>
      <div className="cover__shade" aria-hidden="true" />

      <div className="cover__top">
        {/* الشعار في أعلى اليمين بحسب «مكان الشعار» في دليل الهوية */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cover__logo" src={asset("/brand/logo-white.svg")!} alt={cover.org} width={190} height={94} />
      </div>

      <div className="cover__inner">
        <div className="cover__body">
          <motion.h1
            id="cover-title"
            className="cover__title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          >
            {cover.title}
            <span className="cover__year num">{cover.year}</span>
          </motion.h1>
          <motion.p
            className="cover__org"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {cover.org}
          </motion.p>
          <motion.div
            className="cover__actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease }}
          >
            <a href="#about" className="btn btn--light">
              {cover.cta}
              <span className="arrow-btn arrow-btn--sm" aria-hidden="true">
                <IconArrowDown width={16} height={16} className="cover__scroll-hint" />
              </span>
            </a>
            <a href={asset("/report-2026.pdf")!} download className="btn btn--ghost">
              <IconDownload width={18} height={18} />
              تحميل التقرير PDF
            </a>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
