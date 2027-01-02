import { siteStage, type SiteStage } from "@/lib/site";
import { hiringPages } from "@/data/hiring-pages";
import { products } from "@/data/products";
import type { HelperJobsPage } from "@/data/helper-jobs";
import type { HelperWorkPage } from "@/data/helper-work";
import { salaryGuides } from "@/data/salary-guides";
import { services } from "@/data/services";
import {
  pricingPageStatus,
  getBuiltHiringPages,
  getCity,
  getLocalityPage,
  getServiceCity,
  getServiceCityContent,
  hiringPageStatus,
  getService,
  getSiteRoutes,
  productStatus,
  salaryGuideStatus,
  serviceCityStatus,
  serviceHubStatus,
  type LocalityPage,
} from "./index";
import { findHelperJobs, isHelperJobsBuilt } from "./helper-jobs";
import { findHelperWork, isHelperWorkBuilt } from "./helper-work";
import { isBuilt } from "./publishing";
import { inStageScope } from "./release-scope";
import { salaryGuidePath } from "./salary-guides";
import type { BusinessModel, City, HiringPage, OnDemandProduct, PublishStatus, SalaryGuide, Service, ServiceCity, ServiceCityContent } from "./types";

export type ResolvedRoute =
  | { kind: "pricing"; status: PublishStatus }
  | { kind: "jobs"; model: "both"; page: HelperJobsPage; status: PublishStatus }
  | { kind: "work"; model: "both"; page: HelperWorkPage; status: PublishStatus }
  | { kind: "product"; model: "onDemand"; product: OnDemandProduct; service: Service; status: PublishStatus }
  | { kind: "guide"; model: "marketplace"; guide: SalaryGuide; service: Service; city: City; status: PublishStatus }
  | { kind: "hiring"; model: "marketplace"; page: HiringPage; service: Service; status: PublishStatus }
  | { kind: "service"; model: BusinessModel; service: Service; status: PublishStatus }
  | {
      kind: "service-city";
      model: BusinessModel;
      service: Service;
      city: City;
      page: ServiceCity;
      content: ServiceCityContent;
      status: PublishStatus;
    }
  | { kind: "locality"; model: BusinessModel; service: Service; city: City; page: LocalityPage; status: PublishStatus };

/** The service and model a first URL segment belongs to: "maid" → marketplace, "hourly-maid" → on-demand. */
function serviceForSlug(slug: string): { service: Service; model: BusinessModel } | null {
  for (const service of services) {
    if (service.slug === slug) return { service, model: "marketplace" };
    if (service.onDemand.slug === slug) return { service, model: "onDemand" };
  }
  return null;
}

/**
 * Maps URL segments to content, applying publishing rules:
 *   /maid/, /maid/mumbai/, /maid/mumbai/andheri-west/       marketplace
 *   /hourly-maid/, /hourly-maid/mumbai/                      on-demand
 *   /one-time-cleaning/                                      on-demand product page
 *   /maid-salary/mumbai/                                     salary guide (no /maid-salary/ index yet)
 *   /full-time-maid/                                         hiring page (src/data/hiring-pages.ts)
 *   /jobs/, /hi/jobs/, /mr/jobs/, /kn/jobs/                  helper recruitment (own page file)
 *   /hi/jobs/cook/, /hi/jobs/care/, /mr/jobs/cook/           one kind of helper work (src/data/helper-work.ts)
 */
export function resolveRoute(segments: string[], stage: SiteStage = siteStage): ResolvedRoute | null {
  const [serviceSlug, citySlug, localitySlug, ...extra] = segments;
  if (!serviceSlug || extra.length > 0) return null;

  // Helper recruitment pages have their own layout and page file (src/pages/[...helperJobs].astro).
  const jobs = findHelperJobs(segments);
  if (jobs) return isHelperJobsBuilt(jobs, stage) ? { kind: "jobs", model: "both", page: jobs, status: jobs.publishStatus } : null;
  const work = findHelperWork(segments);
  if (work) return isHelperWorkBuilt(work, stage) ? { kind: "work", model: "both", page: work, status: work.publishStatus } : null;

  // /pricing/ shares this route so it is generated only when built for the stage.
  if (serviceSlug === "pricing") {
    if (citySlug) return null;
    const status = pricingPageStatus(stage);
    return isBuilt(status, stage) && inStageScope("/pricing/", stage) ? { kind: "pricing", status } : null;
  }

  // On-demand product pages (/one-time-cleaning/) are single-segment pages of their own.
  const product = products.find((p) => p.slug === serviceSlug);
  if (product) {
    const service = getService(product.service);
    if (citySlug || !service) return null;
    const status = productStatus(product);
    return isBuilt(status, stage) && inStageScope(`/${serviceSlug}/`, stage) ? { kind: "product", model: "onDemand", product, service, status } : null;
  }

  // Salary guides exist per city only: /maid-salary/mumbai/ (there is no /maid-salary/ page).
  if (salaryGuides.some((g) => g.slug === serviceSlug)) {
    const guide = salaryGuides.find((g) => g.slug === serviceSlug && g.city === citySlug);
    if (!guide || localitySlug) return null;
    const service = getService(guide.service);
    const city = getCity(guide.city);
    if (!service || !city) return null;
    const status = salaryGuideStatus(guide);
    return isBuilt(status, stage) && inStageScope(salaryGuidePath(guide), stage) ? { kind: "guide", model: "marketplace", guide, service, city, status } : null;
  }

  // Hiring pages (/full-time-maid/) are single-segment marketplace pages of their own.
  if (hiringPages.some((p) => p.slug === serviceSlug)) {
    const page = getBuiltHiringPages(stage).find((p) => p.slug === serviceSlug);
    const service = page && getService(page.service);
    return !citySlug && page && service ? { kind: "hiring", model: "marketplace", page, service, status: hiringPageStatus(page) } : null;
  }

  const match = serviceForSlug(serviceSlug);
  if (!match) return null;
  const { service, model } = match;

  if (!citySlug) {
    const status = serviceHubStatus(service, model);
    return isBuilt(status, stage) && inStageScope(`/${serviceSlug}/`, stage) ? { kind: "service", model, service, status } : null;
  }

  const city = getCity(citySlug);
  if (!city) return null;

  if (!localitySlug) {
    const page = getServiceCity(service.slug, citySlug, model);
    if (!page) return null;
    const status = serviceCityStatus(page);
    return isBuilt(status, stage) && inStageScope(`/${serviceSlug}/${citySlug}/`, stage)
      ? { kind: "service-city", model, service, city, page, content: getServiceCityContent(page), status }
      : null;
  }

  const page = getLocalityPage(service.slug, citySlug, localitySlug);
  return page && page.content.model === model && inStageScope(`/${serviceSlug}/${citySlug}/${localitySlug}/`, stage) ? { kind: "locality", model, service, city, page, status: "published" } : null;
}

/**
 * Params for getStaticPaths in src/pages/[service]/[...rest].astro — the same registry as the sitemap.
 * Helper recruitment pages are built by src/pages/[...helperJobs].astro (getHelperJobsParams).
 */
export function getServiceRouteParams(stage: SiteStage = siteStage): { service: string; rest: string[] }[] {
  return getSiteRoutes(stage)
    .filter((r) => r.kind !== "home" && r.kind !== "jobs" && r.kind !== "work")
    .map((r) => {
      const [service, ...rest] = r.path.split("/").filter(Boolean);
      // [] is the service hub itself.
      return { service: service!, rest };
    });
}
