import { DepartmentsHub } from "./DepartmentsHub";

export function About() {
  return (
    <section id="about" data-nav-section="about" aria-labelledby="about-title">
      {/* التمهيد وإدارات القطاع ومن يخدمهم القطاع في مشهد واحد */}
      <DepartmentsHub />
    </section>
  );
}
