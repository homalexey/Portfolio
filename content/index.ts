import { code, games, naming, prose } from "./other";
import { scripts } from "./scripts";
import { texts } from "./texts";

export const sections = [texts, scripts, games, naming, prose, code];
export const getSection = (slug: string) => sections.find((s) => s.slug === slug);
