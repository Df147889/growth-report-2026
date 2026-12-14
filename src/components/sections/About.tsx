import { about } from "@/content/report";
import { audienceIcons } from "../Icons";
import { Reveal } from "../motion";
import { SectionHead } from "../SectionHead";
import { DepartmentsHub } from "./DepartmentsHub";

export function About() {
  return (
    <section id="about" data-nav-section="about" aria-labelledby="about-title">
      {/* 1) التمهيد وإدارات القطاع في مشهد واحد */}
      <DepartmentsHub />

      {/* 2) من يخدمهم القطاع */}
      <div className="scene scene--mint">
        <div className="container">
          <SectionHead title={about.audienceHeading} size="m" as="h3" />
          <ul className="audiences">
            {about.audiences.map((a, i) => {
              const Icon = audienceIcons[a.icon];
              return (
                <Reveal as="li" key={a.id} className={`audience audience--${i + 1}`} delay={i * 0.1}>
                  <span className="icon-badge icon-badge--lg">
                    <Icon />
                  </span>
                  <div className="audience__text">
                    <h4 className="audience__name">{a.name}</h4>
                    <p className="audience__detail">{a.detail}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
