/**
 * Homepage options for review (/home-options/a|b|c/): preview only, honest
 * wording, no keyword stuffing. The generated HTML is checked by `npm run seo:preview`.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { home } from "@/data/home";
import { homeChoice, homeCityLinks, homeOptionPath, homeOptions } from "@/data/home-options";
import { firstRelease } from "@/data/release-plan";
import { getSiteRoutes } from "@/lib/content";
import { commercialRules, findViolations, forbiddenInModel, unsupportedClaimRules, verificationRules } from "@/lib/guards/claims";

const TARGETS = [/house help app/gi, /maid app/gi, /maid service app/gi, /cooking maid app/gi, /hire (?:a )?maid online/gi, /hourly maid service/gi];
const strings = (v: unknown): string[] => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : []);

test("homepage options are for review only and the homepage itself is unchanged", () => {
  assert.deepEqual(homeOptions.map((o) => homeOptionPath(o.id)), ["/home-options/a/", "/home-options/b/", "/home-options/c/"]);
  for (const stage of ["production", "release-review", "preview"] as const) {
    assert.deepEqual(getSiteRoutes(stage).filter((r) => r.path.startsWith("/home-options/")), [], stage);
  }
  assert.ok(!firstRelease.some((r) => r.path.startsWith("/home-options/")));
  assert.match(readFileSync("src/pages/home-options/[option].astro", "utf8"), /siteStage === "production" \|\| siteStage === "release-review"\) return \[\]/);
  assert.doesNotMatch(readFileSync("src/pages/index.astro", "utf8"), /home-options/);
  assert.equal(home.headline, "Hire a helper directly, or book help by the hour");
});

test("titles, descriptions and headlines fit search results and differ from each other", () => {
  const all = [home.seo, ...homeOptions.map((o) => o.seo)];
  assert.equal(new Set(all.map((s) => s.title)).size, 4);
  assert.equal(new Set(all.map((s) => s.description)).size, 4);
  for (const o of homeOptions) {
    assert.ok(o.seo.title.length <= 60, `${o.id} title ${o.seo.title.length}`);
    assert.ok(o.seo.description.length >= 70 && o.seo.description.length <= 160, `${o.id} description ${o.seo.description.length}`);
    assert.match(o.seo.title, /MeeHelp/, o.id);
  }
});

test("options use supported wording and do not repeat search phrases", () => {
  const rules = [...verificationRules(), ...commercialRules(), ...unsupportedClaimRules()];
  for (const o of homeOptions) {
    const text = strings({ ...o, seo: undefined });
    for (const s of text) assert.deepEqual(findViolations(s, rules).map((v) => v.rule.id), [], `${o.id}: ${s}`);
    for (const t of TARGETS) assert.ok((text.join(" \n ").match(t) ?? []).length <= 2, `${o.id} repeats ${t}`);
  }
  for (const s of strings(homeChoice.marketplace)) assert.doesNotMatch(s, forbiddenInModel("marketplace"), s);
  for (const s of strings(homeChoice.onDemand)) assert.doesNotMatch(s, forbiddenInModel("onDemand"), s);
});

test("city links point only to pages approved for production", () => {
  const live = new Set(getSiteRoutes("production").map((r) => r.path));
  for (const l of Object.values(homeCityLinks).flat()) assert.ok(live.has(l.path), l.path);
});
