/**
 * Helper recruitment pages (/jobs/, /hi/jobs/, /mr/jobs/, /kn/jobs/): publishing state,
 * token filling, the earnings sum and the hreflang set. Amounts come from
 * `helperFigures` in src/data/helper-jobs.ts and are formatted only here.
 */
import { cities } from "@/data/cities";
import { helperCityNames, helperFigures as f, helperJobsPages, type HelperJobsPage, type HelperLang } from "@/data/helper-jobs";
import { absoluteUrl, siteStage, type SiteStage } from "@/lib/site";
import { isBuilt } from "./publishing";
import { inStageScope } from "./release-scope";
import { rupees } from "./salary-guides";

export function isHelperJobsBuilt(p: HelperJobsPage, stage: SiteStage = siteStage): boolean {
  return isBuilt(p.publishStatus, stage) && inStageScope(p.path, stage);
}

export function getBuiltHelperJobs(stage: SiteStage = siteStage): HelperJobsPage[] {
  return helperJobsPages.filter((p) => isHelperJobsBuilt(p, stage));
}

/** The page for URL segments ["jobs"], ["hi","jobs"], ["mr","jobs"] or ["kn","jobs"], whatever its status. */
export function findHelperJobs(segments: string[]): HelperJobsPage | undefined {
  const path = `/${segments.join("/")}/`;
  return helperJobsPages.find((p) => p.path === path);
}

/** Params for src/pages/[...helperJobs].astro: only pages built for the stage (none on production today). */
export function getHelperJobsParams(stage: SiteStage = siteStage): { helperJobs: string }[] {
  return getBuiltHelperJobs(stage).map((p) => ({ helperJobs: p.path.replace(/^\/|\/$/g, "") }));
}

const orders = f.ordersPerDay * f.daysPerMonth;
const month = (o: { pay: number; charge: number }) => {
  const gross = o.pay * orders;
  const charges = Math.round(o.charge * orders);
  return { gross, charges, left: gross - charges };
};

/** The worked example: 2 orders a day × 26 days, at the 2-hour and the 3-hour rate. */
export const helperExample = { orders, twoHour: month(f.twoHour), threeHour: month(f.threeHour) } as const;

const joinWord: Record<HelperLang, string> = { en: "or", hi: "या", mr: "किंवा", kn: "ಅಥವಾ" };
const andWord: Record<HelperLang, string> = { en: "and", hi: "और", mr: "आणि", kn: "ಮತ್ತು" };
const list = (items: string[], word: string) => `${items.slice(0, -1).join(", ")} ${word} ${items.at(-1)}`;

const tokens = (lang: HelperLang): Record<string, string> => ({
  min: rupees(f.monthlyRange.min),
  max: rupees(f.monthlyRange.max),
  perDay: String(f.ordersPerDay),
  days: String(f.daysPerMonth),
  orders: String(orders),
  pay2: rupees(f.twoHour.pay),
  charge2: rupees(Math.round(f.twoHour.charge)),
  commission: String(f.commissionPercent),
  gst: String(f.gstOnCommissionPercent),
  registration: rupees(f.registration),
  registrationBoth: rupees(f.registrationBoth),
  jacket: rupees(f.jacket),
  extra: rupees(f.noTopUpExtraPerOrder),
  topups: list(f.topUps.map(rupees), joinWord[lang]),
  cities: list(cities.filter((c) => c.marketActive).map((c) => helperCityNames[lang][c.slug] ?? c.name), andWord[lang]),
});

/** Fills {tokens}; an unknown token fails the build. */
export function fillHelperText(lang: HelperLang, text: string): string {
  const t = tokens(lang);
  return text.replace(/\{([a-zA-Z0-9]+)\}/g, (_, key: string) => {
    if (!(key in t)) throw new Error(`Unknown token {${key}} in helper jobs copy (${lang})`);
    return t[key]!;
  });
}

/** Every rupee figure a helper page may show. Anything else fails `npm run seo`. */
export const helperRupeeFigures: number[] = [
  f.monthlyRange.min,
  f.monthlyRange.max,
  f.twoHour.pay,
  f.threeHour.pay,
  Math.round(f.twoHour.charge),
  helperExample.twoHour.gross,
  helperExample.twoHour.charges,
  helperExample.twoHour.left,
  helperExample.threeHour.gross,
  helperExample.threeHour.charges,
  helperExample.threeHour.left,
  f.registration,
  f.registrationBoth,
  f.jacket,
  f.noTopUpExtraPerOrder,
  ...f.topUps,
];

export interface HreflangLink {
  hreflang: string;
  href: string;
}

/**
 * hreflang set for the pages built in this stage: every language version points
 * to all versions including itself, and x-default is the English page.
 */
export function helperHreflang(stage: SiteStage = siteStage): HreflangLink[] {
  const built = getBuiltHelperJobs(stage);
  if (built.length < 2) return [];
  const links = built.map((p) => ({ hreflang: p.lang as string, href: absoluteUrl(p.path) }));
  const fallback = built.find((p) => p.lang === "en");
  return fallback ? [...links, { hreflang: "x-default", href: absoluteUrl(fallback.path) }] : links;
}
