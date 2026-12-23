import { SiteChrome } from "@/components/chrome/SiteChrome";
import { MotionRoot } from "@/components/motion";
import { PillarChapter } from "@/components/pillar/PillarChapter";
import { PillarFolders } from "@/components/pillar/PillarFolders";
import { About } from "@/components/sections/About";
import { Cover } from "@/components/sections/Cover";
import { Events } from "@/components/sections/Events";
import { PillarsDivider } from "@/components/sections/PillarsDivider";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { enablementPillar, growthPillar, satisfactionPillar } from "@/content/report";

export default function Report() {
  return (
    <MotionRoot>
      <SiteChrome />
      <Cover />
      <main id="main" className="main">
        <About />
        <PillarsDivider />
        <PillarFolders
          chapters={{
            [growthPillar.id]: <PillarChapter pillar={growthPillar} />,
            [enablementPillar.id]: <PillarChapter pillar={enablementPillar} />,
            [satisfactionPillar.id]: <PillarChapter pillar={satisfactionPillar} />,
          }}
        />
        <Events />
      </main>
      <SiteFooter />
    </MotionRoot>
  );
}
