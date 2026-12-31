import { getSection } from "@/content";
import { SectionPage } from "@/components/section-page";

const s = getSection("vibecoding")!;
export const metadata = { title: s.title, description: s.intro };
export default function Page() {
  return <SectionPage s={s} />;
}
