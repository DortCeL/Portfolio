import { Portfolio } from "./components/Portfolio";
import { loadSiteContent } from "../lib/content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await loadSiteContent();
  return <Portfolio content={content} />;
}
