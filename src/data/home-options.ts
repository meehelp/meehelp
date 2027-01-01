import type { Faq, Seo } from "@/lib/content/types";

/**
 * THREE HOMEPAGE OPTIONS FOR REVIEW — not published and not the homepage.
 * The homepage is src/data/home.ts + src/pages/index.astro and does not change
 * until the business chooses. These render at /home-options/a|b|c/ in
 * development and preview builds only (noindex); production and release-review
 * never build them, and no page links to them.
 *
 * All three keep the address "/", both propositions in their own sections, and
 * every internal link the homepage has today. Side by side:
 * docs/seo/HOMEPAGE-OPTIONS.md (search figures are in the private approval pack).
 * Delete the options once one is chosen.
 *
 * Copy rules: a target phrase is used where a reader would expect it, at most a
 * few times per page. MeeHelp is an app, never described as an agency or as the
 * employer of helpers.
 */
export type HomeLayout = "app" | "hire" | "choice";

export interface HomeOption {
  id: "a" | "b" | "c";
  name: string;
  layout: HomeLayout;
  seo: Seo;
  eyebrow: string;
  headline: string;
  intro: string;
  categoriesTitle: string;
  /** Link the city names to city pages that are already live. */
  cityLinks: boolean;
  /** Link to the Mumbai salary guide once it is released. */
  salaryGuide: boolean;
  /** Questions added before the current homepage questions. */
  faqs: Faq[];
}

const cookQuestion: Faq = {
  question: "Can I find a cook or cooking maid in the app?",
  answer:
    "Yes. You can find a cook and hire them directly for a regular arrangement, or book a cook by the hour for a single visit, scheduled at least 2 hours ahead.",
};

const appOrServiceQuestion: Faq = {
  question: "Is MeeHelp a maid app or a maid service?",
  answer:
    "It's an app. To find someone for every day, you contact helpers near you and agree the work and salary with them yourself. For a single visit, you book help in the app.",
};

const oneHourQuestion: Faq = {
  question: "Can I book a maid for one hour?",
  answer:
    "The shortest hourly booking is 2 hours. You choose 2 to 12 hours, in 2-hour steps, and schedule at least 2 hours ahead. For a single cleaning visit you can also book a one-time clean, now or for later.",
};

export const homeOptions: HomeOption[] = [
  {
    id: "a",
    name: "App first",
    layout: "app",
    seo: {
      title: "House Help App: Hire Maids, Cooks & Nannies | MeeHelp",
      description:
        "MeeHelp is a house help app for eight Indian cities. Find and hire a maid, cook, nanny or care attendant directly, or book hourly help or a one-time clean.",
    },
    eyebrow: "For homes in eight cities",
    headline: "The house help app for maids, cooks and nannies",
    intro:
      "MeeHelp gives you two ways to get help at home. Find a maid, cook, nanny or care attendant near you and hire them yourself. Or book help in the app: a one-time clean, or a few hours scheduled ahead.",
    categoriesTitle: "Who do you need at home?",
    cityLinks: true,
    salaryGuide: false,
    faqs: [appOrServiceQuestion, cookQuestion, oneHourQuestion],
  },
  {
    id: "b",
    name: "Hire first",
    layout: "hire",
    seo: {
      title: "Hire a Maid, Cook or Nanny Online | MeeHelp Maid App",
      description:
        "Hire a maid, cook or nanny online with the MeeHelp maid app. See helpers near you, contact them directly and agree the salary yourself. Hourly help too.",
    },
    eyebrow: "The MeeHelp maid app",
    headline: "Hire a maid, cook or nanny online, directly",
    intro:
      "See helpers near your address, call the ones you like, and agree the work and salary with them yourself. Need help just once? You can book by the hour too.",
    categoriesTitle: "Who do you want to hire?",
    cityLinks: true,
    salaryGuide: true,
    faqs: [
      {
        question: "How do I hire a maid online?",
        answer:
          "Look for maids near your address in the MeeHelp app and choose a contact plan. Call the helpers you like, agree the work, timings and salary, and invite them for a trial. Then hire the person you choose.",
      },
      cookQuestion,
    ],
  },
  {
    id: "c",
    name: "Every day or by the hour",
    layout: "choice",
    seo: {
      title: "Maid Service App: Every Day or by the Hour | MeeHelp",
      description:
        "Need a maid or cook every day, or just for a few hours? On the MeeHelp maid service app, hire a helper directly or book hourly help and one-time cleaning.",
    },
    eyebrow: "One app for both",
    headline: "A maid or cook every day, or just for a few hours",
    intro:
      "MeeHelp is a maid service app for both needs. Hire someone who comes every day and agree the salary yourself. Or book help for a single visit.",
    categoriesTitle: "Choose the help you need",
    cityLinks: false,
    salaryGuide: false,
    faqs: [oneHourQuestion, cookQuestion],
  },
];

/** City pages that are already live, for the city list. Text is what the link says. */
export const homeCityLinks: Record<string, { path: string; text: string }[]> = {
  mumbai: [
    { path: "/maid/mumbai/", text: "Maid in Mumbai" },
    { path: "/cook/mumbai/", text: "Cook in Mumbai" },
  ],
  "delhi-ncr": [{ path: "/maid/delhi-ncr/", text: "Maid in Delhi NCR" }],
};

/** Option C: the same three questions answered for each way of getting help. */
export const homeChoice = {
  marketplace: {
    title: "Every day",
    goodFor: "Daily cleaning, cooking, childcare or care for a parent.",
    how: "Find helpers near you, contact them and choose yourself.",
    terms: "You agree the hours and salary with the helper.",
  },
  onDemand: {
    title: "For a few hours",
    goodFor: "One cleaning visit, guests, or a day your helper is away.",
    how: "Choose 2 to 12 hours in the app, at least 2 hours ahead. A one-time clean can also be booked for now.",
    terms: "One visit at a time. Book again when you need to.",
  },
} as const;

export const homeOptionPath = (id: HomeOption["id"]) => `/home-options/${id}/`;
