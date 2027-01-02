import type { BusinessModel, ServiceSlug } from "@/lib/content/types";

/**
 * SEO intent map — maintained input for GPT/Claude.
 *
 * These are INTENT TARGETS: the search intents and keyword concepts each page
 * is written to satisfy. They are NOT search-volume estimates; no keyword
 * volume source has been used, and none may be invented here.
 *
 * Per-page details (canonical, title, H1, meta) are derived from the route
 * registry and exported to docs/seo/intent-map.json by `npm run intent-map`.
 * City pages inherit their service × model intent with the city as modifier
 * (e.g. "maid in {city}").
 */
export interface IntentTarget {
  primaryIntent: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  proposition: string;
  /** City-page keyword patterns; {city} is replaced per city. */
  cityKeywords: string[];
}

export const intentTargets: Record<ServiceSlug, Record<BusinessModel, IntentTarget>> = {
  maid: {
    marketplace: {
      primaryIntent: "Find and hire a maid / house help directly for a regular arrangement",
      primaryKeyword: "maid near me",
      supportingKeywords: ["hire maid", "find maid", "house help near me", "domestic helper near me", "maid hiring app", "domestic helper app", "find maid directly", "part-time maid"],
      proposition: "Search helpers, buy a contact plan, contact and hire directly; salary agreed with the helper",
      cityKeywords: ["maid in {city}", "house help in {city}", "domestic helper in {city}"],
    },
    onDemand: {
      // SEO batch 1: the one-time clean intent moved to /one-time-cleaning/ (productIntents below).
      primaryIntent: "Book a maid for a few hours — longer household-help bookings of 2 to 12 hours",
      primaryKeyword: "hourly maid",
      supportingKeywords: ["maid for a few hours", "hourly house help", "longer household-help bookings", "2–12 hour cleaning/help"],
      proposition: "Schedule 2–12 hours of household help in the app for larger jobs; bring-your-own supplies",
      cityKeywords: ["hourly maid in {city}", "book maid in {city}"],
    },
  },
  cook: {
    marketplace: {
      primaryIntent: "Find and hire a home cook directly for regular meals",
      primaryKeyword: "cook for home",
      supportingKeywords: ["find cook", "cook near me", "home cook", "hire cook", "female cook", "live-in cook", "part-time cook"],
      proposition: "Search cooks by household size, contact them directly, agree a trial meal and the salary yourself",
      cityKeywords: ["cook in {city}", "home cook in {city}"],
    },
    onDemand: {
      primaryIntent: "Book a cook by the hour for guests, a family meal or meal prep",
      primaryKeyword: "hourly cook",
      supportingKeywords: ["book cook", "cook for party at home", "cook for a day", "cook for guests"],
      proposition: "Schedule a cook by the hour in the app (2–12 hours, up to 5 days ahead)",
      cityKeywords: ["hourly cook in {city}", "book cook in {city}"],
    },
  },
  "babysitter-nanny": {
    marketplace: {
      primaryIntent: "Find and hire a babysitter or nanny directly for regular childcare",
      primaryKeyword: "nanny near me",
      supportingKeywords: ["babysitter near me", "babysitter for home", "nanny for home", "full-time nanny", "maid for baby care", "nanny charges", "baby care at home"],
      proposition: "Search nannies, contact and meet them, agree hours and salary directly",
      cityKeywords: ["nanny in {city}", "babysitter in {city}"],
    },
    onDemand: {
      primaryIntent: "Book a babysitter for a few hours",
      primaryKeyword: "hourly babysitter",
      supportingKeywords: ["babysitter for few hours", "book babysitter", "evening babysitter"],
      proposition: "Schedule baby care by the hour in the app (at least 2 hours ahead)",
      cityKeywords: ["hourly babysitter in {city}", "book babysitter in {city}"],
    },
  },
  "elder-care": {
    marketplace: {
      primaryIntent: "Find a care attendant for an older parent and hire them directly",
      primaryKeyword: "elder care at home",
      supportingKeywords: ["elderly caregiver", "elder care helper", "caretaker for elderly", "attendant for old age parents"],
      proposition: "Elder care as a customer need served by the shared care-attendant pool: daily living, mobility, routine and company; hire directly",
      cityKeywords: ["elder care in {city}", "elderly caregiver in {city}"],
    },
    onDemand: {
      primaryIntent: "Book elder care by the hour",
      primaryKeyword: "hourly elder care",
      supportingKeywords: ["on-demand elder care", "attendant for doctor visit", "elder care for few hours"],
      proposition: "Schedule non-medical elder care (company, routine) by the hour in the app",
      cityKeywords: ["hourly elder care in {city}"],
    },
  },
  "patient-care": {
    marketplace: {
      primaryIntent: "Find and hire a patient care attendant directly",
      primaryKeyword: "patient attendant",
      supportingKeywords: ["patient care at home", "patient care attendant", "attendant for bedridden patient", "home attendant after surgery"],
      proposition: "Attendant support for someone ill, recovering or bedridden (non-invasive); contact attendants directly, agree shifts and salary",
      cityKeywords: ["patient attendant in {city}", "patient care in {city}"],
    },
    onDemand: {
      primaryIntent: "Book a patient care attendant by the hour",
      primaryKeyword: "hourly patient care",
      supportingKeywords: ["patient attendant for few hours", "attendant after discharge", "caregiver relief"],
      proposition: "Schedule non-medical personal care for a patient by the hour in the app",
      cityKeywords: ["hourly patient care in {city}"],
    },
  },
};

/** Hiring pages (src/data/hiring-pages.ts): one way of hiring each. Moved off /maid/, which keeps "maid near me". */
export const hiringIntents = {
  "full-time-maid": {
    primaryIntent: "Find and hire a full-time maid who lives in",
    primaryKeyword: "full-time maid",
    supportingKeywords: ["24-hour maid", "live-in maid", "permanent maid for home", "full-time maid near me", "stay at home maid", "live-in maid agency"],
    proposition: "What full-time and live-in mean, what to agree first, then contact helpers directly in the app",
  },
  "how-to-hire-a-maid": {
    primaryIntent: "Learn how to find and hire a maid safely, step by step",
    primaryKeyword: "how to hire a maid",
    supportingKeywords: ["how to find a maid for home", "hire a maid without an agency", "questions to ask a maid", "agreement with maid", "maid police verification"],
    proposition: "Six steps from the list of work to the written agreement, then contact helpers directly in the app",
  },
  "how-to-hire-a-cook": {
    primaryIntent: "Learn how to choose a home cook: questions, trial meal, what to agree",
    primaryKeyword: "how to hire a cook for home",
    supportingKeywords: ["how to find a cook for home", "questions to ask a cook", "cook trial meal", "cook agreement", "part-time or full-time cook", "what changes a cook's salary"],
    proposition: "Five steps from a normal week of food to the written agreement, then contact cooks directly in the app",
  },
  "how-to-hire-a-nanny": {
    primaryIntent: "Learn how to choose a nanny safely, step by step",
    primaryKeyword: "how to hire a nanny",
    supportingKeywords: ["questions to ask a nanny", "nanny interview questions", "babysitter or nanny", "nanny trial days", "how to find a good nanny", "nanny agreement"],
    proposition: "Questions, a meeting with your child and a slow start at home, then contact nannies directly in the app",
  },
  "maid-for-a-day-or-a-month": {
    primaryIntent: "Compare help for one day with a regular monthly maid",
    primaryKeyword: "maid for one day",
    supportingKeywords: ["monthly maid", "one day maid price", "instant maid app or regular maid", "maid on leave what to do", "which maid app is best"],
    proposition: "An honest side-by-side with a sum for your own home, then find your own maid in the app",
  },
  "maid-agency": {
    primaryIntent: "Decide whether to use a maid agency, and what to ask one before paying",
    primaryKeyword: "maid agency",
    supportingKeywords: ["maid agency near me", "house help agency", "maid agency charges", "maid agency or app", "maid placement agency questions"],
    proposition: "Nine questions for any agency, when to walk away, and how hiring directly differs",
  },
  "how-to-hire-a-caretaker": {
    primaryIntent: "Learn how to choose a caretaker for an older parent at home",
    primaryKeyword: "caretaker for elderly parents",
    supportingKeywords: ["how to hire a caretaker", "caretaker for old age person at home", "caregiver for elderly at home", "questions to ask a caretaker", "24-hour caretaker for elderly"],
    proposition: "From one normal day on paper to the first three days at home, then contact care helpers near your parent in the app",
  },
} as const;

/** On-demand product pages (src/data/products.ts). Separate intents from their service hub — never canonical to it. */
export const productIntents = {
  "one-time-cleaning": {
    primaryIntent: "Book a one-time home cleaning visit",
    primaryKeyword: "one-time cleaning",
    supportingKeywords: ["one-time home cleaning", "one-off home cleaning", "book a cleaner for one visit", "short cleaning visit"],
    proposition: "One cleaning visit of 120, 150 or 180 minutes for everyday tasks, booked now or scheduled in the app; bring-your-own supplies",
  },
} as const;

/**
 * Salary guides (src/data/salary-guides.ts), keyed "<slug>/<city>". One page owns the whole
 * salary/cost cluster for the city — no separate page per variation. Informational intent that
 * hands over to the marketplace city page (/maid/mumbai/), which keeps "maid in Mumbai".
 */
export const guideIntents: Record<string, { primaryIntent: string; primaryKeyword: string; supportingKeywords: readonly string[]; proposition: string }> = {
  "maid-salary/mumbai": {
    primaryIntent: "Find out what a maid costs in Mumbai before hiring (salary guide)",
    primaryKeyword: "maid salary in Mumbai",
    supportingKeywords: [
      "maid charges in Mumbai",
      "part time maid salary Mumbai",
      "part time maid charges Mumbai",
      "full time maid salary Mumbai",
      "live in maid salary Mumbai",
      "24 hour maid salary Mumbai",
      "how much does a maid cost in Mumbai",
    ],
    proposition: "Indicative Mumbai market salary ranges by arrangement, what changes them and what to agree; then find maids on /maid/mumbai/",
  },
  "maid-salary/delhi-ncr": {
    primaryIntent: "Find out what a maid costs in Delhi NCR before hiring (salary guide)",
    primaryKeyword: "maid salary in Delhi",
    supportingKeywords: [
      "maid charges in Delhi",
      "maid salary in Gurgaon",
      "maid salary in Noida",
      "full time maid salary in Delhi",
      "24 hour maid salary Delhi",
      "house maid salary in Delhi",
    ],
    proposition: "Indicative Delhi NCR market salary ranges, how the type of home and the hours change them; then find maids on /maid/delhi-ncr/",
  },
  "maid-salary/bengaluru": {
    primaryIntent: "Find out what a maid costs in Bengaluru before hiring (salary guide)",
    primaryKeyword: "maid salary in Bangalore",
    supportingKeywords: [
      "maid charges in Bangalore",
      "full time maid salary in Bangalore",
      "cooking maid salary in Bangalore",
      "live in maid salary Bangalore",
      "house maid cost in Bangalore",
    ],
    proposition: "Indicative Bengaluru market salary ranges, with cleaning and cooking together or apart; then find maids on /maid/bengaluru/",
  },
};

/**
 * Helper recruitment pages (src/data/helper-jobs.ts), one per language. For people looking for WORK:
 * these never target the customer keywords above ("maid near me", "hire a cook"). They are intent
 * targets; no search volume is claimed.
 */
export const helperJobsIntents: Record<
  "en" | "hi" | "mr" | "kn",
  { primaryIntent: string; primaryKeyword: string; supportingKeywords: readonly string[]; proposition: string }
> = {
  en: {
    primaryIntent: "Find domestic work near home (helper looking for work)",
    primaryKeyword: "maid jobs near me",
    supportingKeywords: [
      "domestic helper jobs",
      "cook jobs near me",
      "babysitter jobs near me",
      "caretaker jobs",
      "part time maid jobs",
      "full time maid jobs",
      "MeeHelp Partner app",
      "how can I get maid work near my house",
    ],
    proposition: "Domestic work near home through the MeeHelp Partner app, with an earnings example and every charge listed before sign-up",
  },
  hi: {
    primaryIntent: "घर के पास घरेलू काम ढूँढना (काम ढूँढने वाले हेल्पर)",
    primaryKeyword: "घर के पास काम चाहिए",
    supportingKeywords: [
      "मेड की नौकरी",
      "खाना बनाने का काम कैसे मिले",
      "घरों की साफ़-सफ़ाई का काम कैसे मिले",
      "बच्चे संभालने का काम",
      "बुज़ुर्गों की देखभाल का काम",
      "मरीज़ की देखभाल का काम",
      "पार्ट टाइम घर का काम",
      "घरेलू नौकरी के लिए मोबाइल नंबर चाहिए",
    ],
    proposition: "MeeHelp Partner ऐप से घर के पास काम, कमाई का उदाहरण और सारे चार्ज पहले से लिखे हुए",
  },
  mr: {
    primaryIntent: "घराजवळ घरकाम शोधणे (काम शोधणारे हेल्पर)",
    primaryKeyword: "घरकाम कसे मिळेल",
    supportingKeywords: [
      "घरकाम पाहिजे",
      "स्वयंपाकाचे काम कसे मिळवावे",
      "घर साफसफाईचे काम",
      "धुणी भांडी काम",
      "मुले सांभाळण्याचे काम",
      "रुग्णाची देखभाल काम",
      "पार्ट टाइम घरकाम",
    ],
    proposition: "MeeHelp Partner ॲपमधून घराजवळचे काम, कमाईचे उदाहरण आणि सर्व शुल्क आधीच लिहिलेले",
  },
  kn: {
    primaryIntent: "ಮನೆ ಹತ್ತಿರ ಮನೆ ಕೆಲಸ ಹುಡುಕುವುದು (ಕೆಲಸ ಹುಡುಕುವವರು)",
    primaryKeyword: "ಮನೆ ಕೆಲಸ ಬೇಕಾಗಿದೆ",
    supportingKeywords: [
      "ಮನೆ ಕೆಲಸ ಬೇಕು",
      "mane kelasa jobs",
      "ಅಡುಗೆ ಕೆಲಸ",
      "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಕೆಲಸ ಬೇಕಾಗಿದೆ",
      "ಪಾರ್ಟ್ ಟೈಮ್ ಕೆಲಸ",
      "ಮಗು ನೋಡಿಕೊಳ್ಳುವ ಕೆಲಸ",
    ],
    proposition: "MeeHelp Partner ಆ್ಯಪ್‌ನಿಂದ ಮನೆ ಹತ್ತಿರದ ಕೆಲಸ, ಉದಾಹರಣೆ ಲೆಕ್ಕ ಮತ್ತು ಎಲ್ಲಾ ಶುಲ್ಕ ಮೊದಲೇ ಬರೆದಿದೆ",
  },
};

export const siteIntents = {
  home: {
    primaryIntent: "Understand MeeHelp: hire a helper directly or book help by the hour",
    primaryKeyword: "domestic helper app",
    supportingKeywords: ["maid hiring app", "house help app", "book home help today", "MeeHelp"],
    proposition: "Two ways to get help at home: direct hiring (contact plans) or hourly booking",
  },
  pricing: {
    primaryIntent: "Compare MeeHelp contact plans before hiring directly",
    primaryKeyword: "MeeHelp plans",
    supportingKeywords: ["maid hiring app price", "helper contact plan", "MeeHelp subscription"],
    proposition: "Home, Office and Business plans give a set number of helper contacts",
  },
};
