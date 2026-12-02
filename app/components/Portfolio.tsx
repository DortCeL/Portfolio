import type { SiteContent } from "../data/portfolio";
import { About } from "./About";
import { BackToTop } from "./BackToTop";
import { CursorRing } from "./effects/CursorRing";
import { ScrollProgress } from "./effects/ScrollProgress";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Nav } from "./Nav";
import { SmoothScroll } from "./SmoothScroll";
import { Stacks } from "./Stacks";
import { Work } from "./Work";

export function Portfolio({ content }: { content: SiteContent }) {
  return (
    <SmoothScroll>
      <div className="site">
        <svg className="grain" aria-hidden="true">
          <filter id="site-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#site-grain)" />
        </svg>
        <ScrollProgress />
        <CursorRing />
        <Nav email={content.profile.email} />
        <main>
          <Hero profile={content.profile} />
          <About profile={content.profile} />
          <Stacks skills={content.profile.skills} tools={content.profile.tools} />
          <Work projects={content.projects} />
        </main>
        <Footer profile={content.profile} />
        <BackToTop />
      </div>
    </SmoothScroll>
  );
}
