import type { SiteContent } from "../data/portfolio";
import { About } from "./About";
import { BackToTop } from "./BackToTop";
import { CursorRing } from "./effects/CursorRing";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Nav } from "./Nav";
import { Stacks } from "./Stacks";
import { Work } from "./Work";

export function Portfolio({ content }: { content: SiteContent }) {
  return (
    <div className="site">
      <div className="scroll-progress" aria-hidden />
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
  );
}
