/**
 * Pages for one kind of helper work (/hi/jobs/cook/, /hi/jobs/care/, /mr/jobs/cook/): publishing
 * state and lookup. A page is built only when the main helper page of its
 * language is built too, because the charges and the earnings example live there.
 */
import { helperJobsPages, type HelperJobsPage } from "@/data/helper-jobs";
import { helperWorkPages, type HelperWorkPage } from "@/data/helper-work";
import { siteStage, type SiteStage } from "@/lib/site";
import { isHelperJobsBuilt } from "./helper-jobs";
import { isBuilt } from "./publishing";
import { inStageScope } from "./release-scope";

/** The main helper page in the language of a work page. */
export const mainHelperPage = (p: HelperWorkPage): HelperJobsPage => helperJobsPages.find((m) => m.lang === p.lang)!;

export function isHelperWorkBuilt(p: HelperWorkPage, stage: SiteStage = siteStage): boolean {
  return isBuilt(p.publishStatus, stage) && inStageScope(p.path, stage) && isHelperJobsBuilt(mainHelperPage(p), stage);
}

export function getBuiltHelperWork(stage: SiteStage = siteStage): HelperWorkPage[] {
  return helperWorkPages.filter((p) => isHelperWorkBuilt(p, stage));
}

export function findHelperWork(segments: string[]): HelperWorkPage | undefined {
  const path = `/${segments.join("/")}/`;
  return helperWorkPages.find((p) => p.path === path);
}
