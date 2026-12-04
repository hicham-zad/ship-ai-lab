import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, drinksTable, figure, moneyTable } from './shared';

// "N days without alcohol" pages (plan docs/sobergirl-seo-plan-2026-10.md, section B), written to
// docs/skills/04-seo-blog-writer.skill.md. Each page has one window of its own to cover, a counter,
// and a "today's focus" tied to an app feature. Days with no facts of their own link to a neighbour
// instead (day 9 is covered by 10-days-sober).

const page = (a: Omit<Article, 'sources' | 'kicker'>): Article => ({ kicker: 'Day by day', sources: [], ...a });

export const DAY_ARTICLES: Article[] = [
];
