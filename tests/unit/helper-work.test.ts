/** Pages for one kind of helper work (/hi/jobs/cook/, /hi/jobs/care/, /mr/jobs/cook/): unpublished, no amounts, no promises, never nursing. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { evidence } from "@/data/evidence";
import { helperJobsPages } from "@/data/helper-jobs";
import { helperWorkPages } from "@/data/helper-work";
import { firstRelease } from "@/data/release-plan";
import { getSiteRoutes } from "@/lib/content";
import { mainHelperPage } from "@/lib/content/helper-work";
import { resolveRoute } from "@/lib/content/resolve";
import { commercialRules, findViolations, helperOwnHoursPattern, helperPromisePattern, unsupportedClaimRules, verificationRules } from "@/lib/guards/claims";
import { routeMetadata } from "@/lib/seo/route-meta";

const strings = (v: unknown, out: string[] = []): string[] => {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
};

test("work pages are in review and depend on the main helper page of their language", () => {
  assert.deepEqual(helperWorkPages.map((p) => p.path), ["/hi/jobs/cook/", "/hi/jobs/care/", "/mr/jobs/cook/"]);
  for (const p of helperWorkPages) {
    assert.equal(p.publishStatus, "review", p.path);
    assert.equal(mainHelperPage(p).lang, p.lang);
    assert.ok(p.path.startsWith(mainHelperPage(p).path));
    assert.equal(resolveRoute(p.path.split("/").filter(Boolean), "preview")?.kind, "work");
    for (const stage of ["production", "release-review"] as const) {
      assert.equal(resolveRoute(p.path.split("/").filter(Boolean), stage), null, stage);
      assert.ok(!getSiteRoutes(stage).some((r) => r.path === p.path), stage);
    }
  }
  assert.ok(!firstRelease.some((r) => helperWorkPages.some((p) => p.path === r.path)));
});

test("no amounts, promises, own-hours wording or unsupported claims", () => {
  const rules = [...verificationRules(), ...commercialRules(), ...unsupportedClaimRules()];
  for (const p of helperWorkPages) for (const s of strings(p)) {
    assert.doesNotMatch(s, /[₹%]|\bRs\b|रुपये|रुपयां|हज़ार|हजार/, `${p.path}: ${s}`);
    assert.doesNotMatch(s, helperPromisePattern, `${p.path}: ${s}`);
    assert.doesNotMatch(s, helperOwnHoursPattern, `${p.path}: ${s}`);
    assert.deepEqual(findViolations(s, rules).map((v) => v.rule.id), [], `${p.path}: ${s}`);
  }
});

test("care work is never nursing: injections and wounds are named only to say no", () => {
  const care = helperWorkPages.find((p) => p.slug === "care")!;
  const clinical = strings(care).filter((s) => /इंजेक्शन|घाव|पट्टी/.test(s));
  assert.equal(clinical.length, 1);
  assert.match(clinical[0]!, /न करें/);
  assert.match(strings(care).join(" "), /24 घंटे काम करना नहीं है/);
});

test("each page says that charges apply, adds its own words and has its own title", () => {
  const main = new Set(helperJobsPages.flatMap((p) => strings(p)).filter((s) => s.length > 40));
  const seen = new Map<string, string>();
  for (const p of helperWorkPages) {
    assert.match(p.app.more, /चार्ज लगते हैं|शुल्क लागते/, p.path);
    assert.ok(p.seo.title.length <= 65, `${p.path} title ${p.seo.title.length}`);
    assert.ok(p.seo.description.length >= 70 && p.seo.description.length <= 160, `${p.path} description ${p.seo.description.length}`);
    assert.ok(p.faqs.items.length >= 5);
    for (const s of strings([p.sections, p.faqs, p.answer]).filter((x) => x.length > 40)) {
      assert.ok(!main.has(s), `copied from the main page: ${s}`);
      assert.ok(!seen.has(s), `also on ${seen.get(s)}: ${s}`);
      seen.set(s, p.path);
    }
  }
});

test("no hreflang, no customer app banner, and every fact is in the evidence ledger", () => {
  const ids = new Set(evidence.map((e) => e.id));
  for (const p of helperWorkPages) {
    const route = resolveRoute(p.path.split("/").filter(Boolean), "preview");
    assert.ok(route?.kind === "work");
    const meta = routeMetadata(route);
    assert.equal(meta.canonical, `https://meehelp.in${p.path}`);
    assert.equal(meta.openGraph?.locale, mainHelperPage(p).ogLocale);
    assert.equal(meta.smartAppBanner, false);
    for (const id of p.evidence) assert.ok(ids.has(id), id);
  }
});
