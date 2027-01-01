/** Hiring pages (/full-time-maid/): unpublished, no amounts, nobody works 24 hours, no promises the business has not approved. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { hiringPagePath, hiringPages } from "@/data/hiring-pages";
import { hiringIntents, intentTargets } from "@/data/intent-map";
import { factById } from "@/data/product-facts";
import { getSiteRoutes } from "@/lib/content";
import { resolveRoute } from "@/lib/content/resolve";
import { clinicalClaimFindings, commercialRules, findViolations, priceStringPattern, unsupportedClaimRules, verificationRules } from "@/lib/guards/claims";

const strings = (v: unknown, out: string[] = []): string[] => {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
};

test("hiring pages are in review: in preview, absent from production and release-review", () => {
  for (const p of hiringPages) {
    const path = hiringPagePath(p.slug);
    assert.equal(p.publishStatus, "review", path);
    assert.equal(resolveRoute([p.slug], "preview")?.kind, "hiring");
    assert.equal(resolveRoute([p.slug, "mumbai"], "preview"), null, "no city versions");
    for (const stage of ["production", "release-review"] as const) {
      assert.equal(resolveRoute([p.slug], stage), null, stage);
      assert.ok(!getSiteRoutes(stage).some((r) => r.path === path), stage);
    }
  }
});

test("no amounts, unsupported claims or clinical claims", () => {
  const rules = [...verificationRules(), ...commercialRules(), ...unsupportedClaimRules()];
  for (const p of hiringPages) for (const s of strings(p)) {
    assert.doesNotMatch(s, new RegExp(priceStringPattern.source), s);
    assert.deepEqual(findViolations(s, rules).map((v) => v.rule.id), [], s);
    assert.deepEqual(clinicalClaimFindings(s), [], s);
  }
});

test("a 24-hour maid is explained as living in, with rest and a day off", () => {
  const text = strings(hiringPages.find((p) => p.slug === "full-time-maid")).join(" ");
  assert.match(text, /They do not work for 24 hours/);
  assert.match(text, /weekly day off/);
  for (const p of hiringPages) for (const id of p.factIds) assert.equal(factById(id).model, "marketplace", id);
});

test("the page owns its searches: /maid/ no longer targets them", () => {
  const own = hiringIntents["full-time-maid"];
  const maid = intentTargets.maid.marketplace;
  for (const k of [own.primaryKeyword, ...own.supportingKeywords]) assert.ok(!maid.supportingKeywords.includes(k), k);
  assert.equal(maid.primaryKeyword, "maid near me");
});
