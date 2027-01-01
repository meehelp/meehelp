/**
 * Helper recruitment pages (/jobs/, /hi/jobs/, /mr/jobs/, /kn/jobs/): unpublished state,
 * honest earnings and charges wording, languages, and separation from the
 * customer app. The generated HTML is checked by `npm run seo:preview`.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { analyticsEvents } from "@/lib/analytics/config";
import { appLinks, partnerApp, partnerStoreUrl } from "@/data/app-links";
import { cities } from "@/data/cities";
import { evidence } from "@/data/evidence";
import { helperCityNames, helperEvidence, helperFigures as f, helperJobsPages, type HelperJobsPage } from "@/data/helper-jobs";
import { firstRelease } from "@/data/release-plan";
import { getSiteRoutes } from "@/lib/content";
import { fillHelperText, getHelperJobsParams, helperExample, helperHreflang, helperRupeeFigures } from "@/lib/content/helper-jobs";
import { resolveRoute } from "@/lib/content/resolve";
import { rupees } from "@/lib/content/salary-guides";
import { clinicalClaimFindings, commercialRules, findViolations, helperGstPhrase, helperOwnHoursPattern, helperPromisePattern, priceStringPattern, unsupportedClaimRules, verificationRules } from "@/lib/guards/claims";
import { routeMetadata } from "@/lib/seo/route-meta";
import { webPageSchema } from "@/lib/seo/schema";

const PATHS = ["/jobs/", "/hi/jobs/", "/mr/jobs/", "/kn/jobs/"];
const strings = (v: unknown, out: string[] = []): string[] => {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
};
const copy = (p: HelperJobsPage) => strings(p).map((s) => fillHelperText(p.lang, s));

test("helper pages are in review: built for preview, absent from production and release-review", () => {
  assert.deepEqual(helperJobsPages.map((p) => p.path), PATHS);
  for (const p of helperJobsPages) assert.equal(p.publishStatus, "review", p.path);
  assert.deepEqual(getHelperJobsParams("preview"), [{ helperJobs: "jobs" }, { helperJobs: "hi/jobs" }, { helperJobs: "mr/jobs" }, { helperJobs: "kn/jobs" }]);
  for (const stage of ["production", "release-review"] as const) {
    assert.deepEqual(getHelperJobsParams(stage), [], stage);
    assert.deepEqual(getSiteRoutes(stage).filter((r) => PATHS.includes(r.path)), [], stage);
    for (const p of PATHS) assert.equal(resolveRoute(p.split("/").filter(Boolean), stage), null, `${stage} ${p}`);
  }
  assert.ok(!firstRelease.some((r) => PATHS.includes(r.path)), "not in the approved release list");
  assert.equal(resolveRoute(["en", "jobs"], "preview"), null);
  assert.equal(resolveRoute(["hi"], "preview"), null);
});

test("the earnings example is worked out from the app's own rates", () => {
  assert.equal(helperExample.orders, 52);
  assert.deepEqual(helperExample.twoHour, { gross: 24544, charges: 3864, left: 20680 });
  assert.deepEqual(helperExample.threeHour, { gross: 29588, charges: 4659, left: 24929 });
  // The charge per order is 15% commission plus 5% GST on it (the app rounds to the nearest 10 paise).
  for (const o of [f.twoHour, f.threeHour]) {
    assert.ok(Math.abs((o.pay * f.commissionPercent) / 100 * (1 + f.gstOnCommissionPercent / 100) - o.charge) < 0.06, String(o.pay));
  }
  // "About 25,000 to 30,000" is a fair rounding of the two gross totals.
  assert.ok(Math.abs(f.monthlyRange.min - helperExample.twoHour.gross) / helperExample.twoHour.gross < 0.02);
  assert.ok(Math.abs(f.monthlyRange.max - helperExample.threeHour.gross) / helperExample.threeHour.gross < 0.02);
});

test("the range appears only in the example, never in titles, descriptions, headings or other sections", () => {
  for (const p of helperJobsPages) {
    const { earnings, ...rest } = p;
    assert.equal(strings(earnings).filter((s) => /\{(?:min|max)\}/.test(s)).length, 1, p.path);
    assert.deepEqual(strings(rest).filter((s) => /\{(?:min|max)\}/.test(s)), [], p.path);
    for (const s of [p.seo.title, p.seo.description, p.linkText, ...strings(p.hero), p.closing.title, p.closing.text]) {
      assert.doesNotMatch(s, /\{|₹/, `${p.path}: amount in "${s}"`);
    }
    // Always next to the figure, never folded: what is taken, and what it depends on.
    assert.equal(earnings.notes.length, 4, p.path);
    assert.match(earnings.rowCharges, /\{commission\}% \+ GST/, p.path);
    assert.match(earnings.notes[1]!, /\{perDay\}/, `${p.path}: says two orders a day may not come`);
    assert.match(earnings.notes[2]!, /\{extra\} \+ GST/, p.path);
  }
});

test("every charge is listed in every language, with the same amounts", () => {
  const used = (p: HelperJobsPage) => p.charges.items.map((c) => [...`${c.amount} ${c.text}`.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort());
  const reference = used(helperJobsPages[0]!);
  for (const p of helperJobsPages) {
    assert.equal(p.charges.items.length, 6, p.path);
    assert.deepEqual(used(p), reference, p.path);
    // The amount itself is in the always-visible part. Fines have none: the app and the server disagree.
    const amounts = p.charges.items.map((c) => [...c.amount.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).join());
    assert.deepEqual(amounts, ["registration", "jacket", "commission", "extra", "", ""], p.path);
    assert.doesNotMatch(`${p.charges.items[4]!.brief} ${p.charges.items[4]!.text}`, /[₹\d{]/, `${p.path}: no fine amounts`);
  }
  for (const n of [f.registration, f.registrationBoth, f.jacket, f.noTopUpExtraPerOrder]) assert.ok(copy(helperJobsPages[0]!).some((s) => s.includes(rupees(n))), String(n));
});

test("helpers mark days and shifts: no page says that they choose their own hours", () => {
  for (const p of helperJobsPages) for (const s of copy(p)) assert.doesNotMatch(s, helperOwnHoursPattern, `${p.path}: ${s}`);
  const shifts = { en: /shifts/, hi: /शिफ़्ट/, mr: /शिफ्ट/, kn: /ಶಿಫ್ಟ್/ };
  for (const p of helperJobsPages) for (const s of [p.seo.description, p.hero.points[1]!.text]) assert.match(s, shifts[p.lang], p.path);
  for (const bad of ["Choose your own hours", "Flexible hours", "काम के घंटे खुद चुनें", "कामाचे दिवस आणि तास तुम्ही निवडा", "ಕೆಲಸದ ಸಮಯವನ್ನು ನೀವೇ ಆರಿಸಿ"]) assert.match(bad, helperOwnHoursPattern);
});

test("no income promise, unsupported claim or unknown amount in any language", () => {
  const allowed = new Set(helperRupeeFigures.map(rupees));
  const rules = [...verificationRules(), ...commercialRules(), ...unsupportedClaimRules()];
  for (const p of helperJobsPages) {
    for (const s of copy(p)) {
      assert.doesNotMatch(s, helperPromisePattern, `${p.path}: ${s}`);
      assert.deepEqual(findViolations(s.replace(helperGstPhrase, ""), rules).map((v) => v.rule.id), [], `${p.path}: ${s}`);
      assert.deepEqual(clinicalClaimFindings(s), [], `${p.path}: ${s}`);
      for (const figure of s.match(priceStringPattern) ?? []) assert.ok(allowed.has(figure.replace(/[.,]+$/, "")), `${p.path}: ${figure}`);
    }
  }
  for (const bad of ["Guaranteed income", "Earn up to 30,000", "average earnings", "100% गारंटी", "हमखास कमाई", "ಖಚಿತ ಆದಾಯ", "ಗ್ಯಾರಂಟಿ"]) assert.match(bad, helperPromisePattern);
});

test("each page is written in its own language, with its own title and description", () => {
  const [en, hi, mr, kn] = helperJobsPages as [HelperJobsPage, HelperJobsPage, HelperJobsPage, HelperJobsPage];
  for (const p of helperJobsPages) {
    assert.ok(p.seo.title.length <= 65, `${p.path} title ${p.seo.title.length}`);
    assert.ok(p.seo.description.length >= 70 && p.seo.description.length <= 160, `${p.path} description ${p.seo.description.length}`);
    assert.equal(p.hero.points.length, 3);
    assert.equal(p.work.tiles.length, 4);
    assert.equal(p.work.items.length, 5);
    assert.equal(p.ways.items.length, 3);
  }
  for (const s of strings(en)) if (s !== en.htmlLang) assert.doesNotMatch(s, /[\u0900-\u097f\u0c80-\u0cff]/, s);
  // Kannada copy is in Kannada script, with no Hindi or Marathi left in it.
  assert.deepEqual(strings(kn).filter((s) => /[\u0900-\u0963\u0966-\u097f]/.test(s)), []);
  // Hindi and Marathi share a script but must not share sentences.
  const shared = strings(hi).filter((s) => /[\u0900-\u097f]/.test(s) && s.length > 25 && strings(mr).includes(s));
  assert.deepEqual(shared, []);
  assert.equal(new Set(helperJobsPages.map((p) => p.seo.title)).size, 4);
  // Marathi letters and words must not leak into Hindi, or the other way round.
  assert.deepEqual(strings(hi).filter((s) => /[ळॲ]|आणि|आहे/.test(s)), []);
  assert.deepEqual(strings(mr).filter((s) => /(?:^|\s)(?:और|है|हैं|नहीं|करें)(?:\s|।|$)|।/.test(s)), []);
});

test("canonical, hreflang and social locale are right for each language", () => {
  const set = helperHreflang("preview");
  assert.deepEqual(set, [
    { hreflang: "en", href: "https://meehelp.in/jobs/" },
    { hreflang: "hi", href: "https://meehelp.in/hi/jobs/" },
    { hreflang: "mr", href: "https://meehelp.in/mr/jobs/" },
    { hreflang: "kn", href: "https://meehelp.in/kn/jobs/" },
    { hreflang: "x-default", href: "https://meehelp.in/jobs/" },
  ]);
  assert.deepEqual(helperHreflang("production"), []);
  for (const p of helperJobsPages) {
    const route = resolveRoute(p.path.split("/").filter(Boolean), "preview");
    assert.ok(route && route.kind === "jobs");
    const meta = routeMetadata(route);
    assert.equal(meta.canonical, `https://meehelp.in${p.path}`);
    assert.equal(meta.openGraph?.locale, p.ogLocale);
    assert.equal(meta.smartAppBanner, false);
    assert.match(meta.robots, /noindex/);
  }
});

test("helper pages promote only MeeHelp Partner, and customer links are untouched", () => {
  assert.notEqual(partnerApp.packageName, appLinks.android.packageName);
  for (const p of helperJobsPages) {
    const url = new URL(partnerStoreUrl(p.playLanguage, `jobs_${p.lang}_hero`));
    assert.equal(url.searchParams.get("id"), "com.aletia.mee_help_business");
    const ref = new URLSearchParams(url.searchParams.get("referrer") ?? "");
    assert.deepEqual([ref.get("utm_source"), ref.get("utm_medium"), ref.get("utm_campaign")], ["meehelp_website", "organic", `jobs_${p.lang}_hero`]);
  }
  assert.notEqual(analyticsEvents.partnerAppDownload, analyticsEvents.appDownload);
  const layout = readFileSync("src/layouts/HelperLayout.astro", "utf8");
  assert.doesNotMatch(layout, /StickyAppBar|SiteHeader|SiteFooter|StoreButton/);
});

test("structured data is WebPage and breadcrumbs only: no JobPosting", () => {
  const p = helperJobsPages[1]!;
  const schema = webPageSchema({ path: p.path, name: p.seo.title, description: p.seo.description, inLanguage: p.htmlLang });
  assert.equal(schema["@type"], "WebPage");
  assert.equal(schema.inLanguage, "hi-IN");
  for (const file of ["src/components/helper-jobs/HelperJobsTemplate.astro", "src/data/helper-jobs.ts", "src/lib/seo/schema.ts"]) {
    assert.doesNotMatch(readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, ""), /JobPosting|AggregateRating|baseSalary/, file);
  }
});

test("city names cover the active cities and helper facts are in the evidence ledger", () => {
  for (const lang of ["en", "hi", "mr", "kn"] as const) assert.deepEqual(Object.keys(helperCityNames[lang]).sort(), cities.map((c) => c.slug).sort(), lang);
  const ids = evidence.map((e) => e.id);
  const used = new Set<string>(Object.values(helperEvidence).flat());
  for (const id of used) assert.ok(ids.includes(id), id);
  for (const id of ids.filter((x) => /^(?:hp|biz\.helper)/.test(x))) assert.ok(used.has(id), `${id} is recorded but not used`);
});
