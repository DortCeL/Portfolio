import { Portfolio } from "./components/Portfolio";
import { defaultContent } from "./data/portfolio";

export default function Home() {
  return <Portfolio content={defaultContent} />;
}
