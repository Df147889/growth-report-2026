import type { Pillar } from "@/content/types";
import { Reveal } from "../motion";

export function PillarOpener({ pillar }: { pillar: Pillar }) {
  return (
    <header className="scene scene--light opener" aria-labelledby={`${pillar.id}-title`}>
      <div className="container opener__grid">
        <div className="opener__text">
          <Reveal delay={0.08}>
            <h2 id={`${pillar.id}-title`} className="opener__name">
              {pillar.name}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="opener__question">{pillar.question}</p>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
