import type { BusinessModel, CitySlug, ServiceCity, ServiceCityContent, ServiceSlug } from "@/lib/content/types";

/**
 * The explicit registry of service × city × model pages. A page exists only if
 * it is listed here — nothing is generated from combinations automatically.
 *
 * All 80 entries (5 services × 8 cities × 2 models) were confirmed available
 * in the Phase 4 brief. Only the three business-approved first-release city
 * pages are published; all other entries remain in review.
 *
 * Content is composed from the service's city frame and the city's tagged
 * facts (src/lib/content/compose.ts). `overrides` holds hand-written content
 * for pages where we have more genuinely local material.
 */
const handwritten: Record<string, Partial<ServiceCityContent>> = {
  // Phase 4.5: hand-written pages keep only local context that changes the
  // hiring decision. Monsoon, festival, police-process and cuisine claims were
  // removed; app mechanics come from src/data/product-facts.ts.
  "maid/mumbai/marketplace": {
    headline: "Maid service in Mumbai: house help that fits your building's routine",
    introduction: [
      "In Mumbai, part-time house help usually works fixed time slots across several flats, often starting early in the morning. Someone who already works in or near your society finds it easier to keep to a fixed slot every day.",
      "Choose the hours you need — part-time from 2 to 12 hours a day, or a live-in helper — then contact helpers near your address and agree the tasks, time slot and salary with them directly.",
    ],
    points: [
      "Daily jhadu-pocha (sweeping and mopping) and dishes in a fixed morning slot",
      "Laundry in flats with limited balcony space for drying",
      "A live-in helper for a family that needs someone through the day",
    ],
    localFaqs: [
      {
        question: "What time do maids in Mumbai usually come?",
        answer:
          "Many part-time helpers work early-morning and late-morning slots across several homes. Agree a fixed time with the helper when you speak to them, and choose hours in the app that match it.",
      },
      {
        question: "My society asks for helper registration. What do I need?",
        answer:
          "Most societies ask for a photo ID. Check with your society office before the helper's first day so they aren't stopped at the gate.",
      },
    ],
    localCta: {
      heading: "Find house help near your building",
      body: "Download the MeeHelp app to see helpers near your address, sorted by distance, and contact them directly.",
    },
    seo: {
      title: "Maid Service in Mumbai – Find House Help Near You | MeeHelp",
      description:
        "Find a part-time or live-in maid in Mumbai, Thane or Navi Mumbai for cleaning, dishes and laundry. See helpers near your building on MeeHelp.",
    },
  },
  "maid/delhi-ncr/marketplace": {
    headline: "Maid service in Delhi NCR, from independent floors to gated societies",
    introduction: [
      "Across Delhi, Gurugram and Noida, homes range from compact flats to independent houses on several floors, so the work involved differs a lot. Being clear about the number of rooms, floors and bathrooms helps you choose the right hours and agree a fair salary.",
      "On MeeHelp you see helpers near your address with their distance in km, contact them directly and agree the work and salary yourself.",
    ],
    points: [
      "Daily cleaning and dishes for independent floors with terraces or balconies",
      "Part-time help for a few hours in the morning, or a live-in helper",
      "Separate hours agreed for each floor, so the salary reflects the work",
    ],
    localFaqs: [
      {
        question: "Can a maid clean a multi-floor independent house?",
        answer:
          "Yes, but it takes longer than a flat. Tell the helper the number of floors, rooms and bathrooms when you speak to them, so you can agree hours and a salary that reflect the work.",
      },
      {
        question: "How do gate passes work in Gurugram and Noida societies?",
        answer:
          "Most gated societies register staff through the society office or a visitor-management app. Register your helper before their first day so they aren't stopped at the gate.",
      },
      {
        question: "Can I find a full-time maid in Delhi, Noida or Gurgaon?",
        answer:
          "Yes. Choose full-time in the app for a helper who lives in your home, or part-time with 8, 10 or 12 hours for someone who goes home at night. Who is available depends on the helpers near your address.",
      },
      {
        question: "How much does a maid in Delhi NCR charge?",
        answer:
          "There is no fixed rate across Delhi NCR, and MeeHelp doesn't set one. Tell the helper your floors, rooms, bathrooms and number of people, then agree one monthly salary for that work.",
      },
    ],
    localCta: {
      heading: "Find house help in Delhi NCR",
      body: "Download the MeeHelp app to see helpers in Delhi, Gurugram or Noida near your address and contact them directly.",
    },
    seo: {
      title: "Maid Service in Delhi NCR – House Help Near You | MeeHelp",
      description:
        "Find a maid in Delhi, Gurugram or Noida for daily cleaning, dishes and laundry. Part-time or live-in house help near you through the MeeHelp app.",
    },
  },
  "maid/bengaluru/marketplace": {
    headline: "Find a maid in Bengaluru for cleaning, cooking or both",
    introduction: [
      "Many families in Bengaluru (Bangalore) want one person for both cleaning and cooking. Others do better with two helpers in different slots. Decide this first, because it changes the hours, the salary and who you should call.",
      "In the MeeHelp app you see helpers near your address with their distance in km. Call the ones you like and agree the work, the time and the salary with them yourself.",
    ],
    points: [
      "Cleaning and dishes in one morning slot before work calls begin",
      "One helper for simple cooking and cleaning in a small flat",
      "A live-in helper when someone is needed through the day",
    ],
    localFaqs: [
      {
        question: "Can one maid do both cooking and cleaning?",
        answer:
          "Some helpers do both. Ask what they cook and how long each part takes. Two hours is rarely enough for a full meal, dishes and floors, so agree longer hours or hire a cook separately.",
      },
      {
        question: "Can I find a live-in maid in Bengaluru?",
        answer:
          "Choose full-time in the app to look for a helper who lives in. Agree working hours, a place to sleep, meals and a weekly day off before they start.",
      },
      {
        question: "How do I find a maid who can reach my apartment on time?",
        answer:
          "Sort the list by distance and start with the nearest helpers. Ask how they travel and which other homes they go to before yours, then agree a time with a little room in it.",
      },
    ],
    localCta: {
      heading: "Find a maid near your apartment",
      body: "Download the MeeHelp app to see helpers near your address in Bengaluru and contact them directly.",
    },
    seo: {
      title: "Maid in Bangalore (Bengaluru) – Cleaning & Cooking | MeeHelp",
      description:
        "Find a maid in Bangalore for cleaning, cooking or both, part-time or live-in. See helpers near your apartment and contact them directly on MeeHelp.",
    },
  },
  "cook/bengaluru/marketplace": {
    headline: "Hire a monthly cook for your home in Bengaluru",
    introduction: [
      "A monthly cook comes at the same time each day and cooks for your family. Decide on the time first: do you need lunch packed before you leave, or dinner ready when you log off? In Bengaluru (Bangalore) traffic, a cook who lives nearby finds it easier to keep a fixed time.",
      "Tell the app how many people you need food for, contact cooks near you and agree a trial meal. You settle the days, the dishes and the salary with the cook yourself.",
    ],
    points: [
      "Breakfast and lunch boxes cooked in one early visit",
      "Dinner for two after work, on weekdays only",
      "All three meals for a larger family",
    ],
    localFaqs: [
      {
        question: "How do I hire a cook for my home in Bangalore?",
        answer:
          "Search for a cook in the MeeHelp app with your address and the number of people at home. Call the cooks you like, ask each one to cook a trial meal, and then agree the timings and the monthly salary.",
      },
      {
        question: "What should I ask a cook before the trial meal?",
        answer:
          "Ask which dishes they cook often, whether they cook vegetarian and non-vegetarian food, which days they can come and how far they travel. Tell them about any allergy at home.",
      },
      {
        question: "Does the cook buy the groceries?",
        answer:
          "Agree this at the start. Many families buy the groceries and the cook tells them what is running out. If the cook shops for you, decide how you will give the money and keep the bills.",
      },
    ],
    localCta: {
      heading: "Find a cook near you in Bengaluru",
      body: "Download the MeeHelp app to see cooks near your address and contact them directly.",
    },
    seo: {
      title: "Cook for Home in Bangalore – Hire a Monthly Cook | MeeHelp",
      description:
        "Hire a monthly cook for your home in Bangalore (Bengaluru). Tell us how many people you are, contact cooks near you and agree a trial meal and salary.",
    },
  },
  "cook/mumbai/marketplace": {
    headline: "Hire a home cook in Mumbai for everyday meals",
    introduction: [
      "Mumbai kitchens are often small and mealtimes are tied to long commutes, so many families want a cook who prepares the day's food in one visit — tiffins packed before you leave, or dinner ready before you get home.",
      "Tell the app how many people you need food for, then contact cooks near you in Mumbai, Thane or Navi Mumbai. Agree a trial meal, the timings and the salary with them directly.",
    ],
    points: [
      "Morning visits to cook breakfast and pack tiffins for office and school",
      "Evening visits so dinner is ready after the commute",
      "One visit that covers both lunch and dinner",
      "A live-in cook for a family that eats at home all day",
    ],
    localFaqs: [
      {
        question: "How do I hire a cook in Mumbai?",
        answer:
          "Search near your address in the MeeHelp app, choose a contact plan and call the cooks you like. Agree a trial meal first. If you like the food, agree the days, timings, dishes and salary, and hire the cook yourself.",
      },
      {
        question: "How much does a cook in Mumbai charge?",
        answer:
          "There is no fixed rate, and MeeHelp doesn't set one. What a cook asks for depends on the number of people, the meals a day, the days a week and how far they travel. Agree one monthly amount after the trial meal.",
      },
      {
        question: "Can I ask for a female cook?",
        answer:
          "Yes. You can set a preference for a male or female cook in the app. Who is available depends on the cooks near your address.",
      },
      {
        question: "Can a cook prepare lunch and dinner in one visit?",
        answer:
          "Many Mumbai families do this to fit around work hours. Discuss it with the cook and agree how food will be stored until dinner.",
      },
      {
        question: "My kitchen is very small. Does that matter?",
        answer:
          "Tell the cook about your kitchen, stove and storage on the first call, so they can plan the cooking around it.",
      },
    ],
    localCta: {
      heading: "Find a home cook in Mumbai",
      body: "Download the MeeHelp app to see cooks near your address and contact them directly.",
    },
    seo: {
      title: "Cook in Mumbai – Hire a Home Cook Near You | MeeHelp",
      description:
        "Hire a home cook in Mumbai, Thane or Navi Mumbai for breakfast, tiffins or dinner — part-time or live-in. Find cooks near you through the MeeHelp app.",
    },
  },
};

const firstReleasePublished = new Set([
  "maid/mumbai/marketplace",
  "maid/delhi-ncr/marketplace",
  "cook/mumbai/marketplace",
]);

const page = (service: ServiceSlug, city: CitySlug, model: BusinessModel): ServiceCity => {
  const key = `${service}/${city}/${model}`;
  const published = firstReleasePublished.has(key);
  return {
    service,
    city,
    model,
    publishStatus: published ? "published" : "review",
    updatedAt: published ? "2026-10-18" : "2026-10-17",
    overrides: handwritten[key],
  };
};

export const serviceCities: ServiceCity[] = [
  // Marketplace — find and hire directly
  page("maid", "mumbai", "marketplace"), page("maid", "delhi-ncr", "marketplace"), page("maid", "bengaluru", "marketplace"), page("maid", "hyderabad", "marketplace"),
  page("maid", "chennai", "marketplace"), page("maid", "pune", "marketplace"), page("maid", "kolkata", "marketplace"), page("maid", "ahmedabad", "marketplace"),
  page("cook", "mumbai", "marketplace"), page("cook", "delhi-ncr", "marketplace"), page("cook", "bengaluru", "marketplace"), page("cook", "hyderabad", "marketplace"),
  page("cook", "chennai", "marketplace"), page("cook", "pune", "marketplace"), page("cook", "kolkata", "marketplace"), page("cook", "ahmedabad", "marketplace"),
  page("babysitter-nanny", "mumbai", "marketplace"), page("babysitter-nanny", "delhi-ncr", "marketplace"), page("babysitter-nanny", "bengaluru", "marketplace"), page("babysitter-nanny", "hyderabad", "marketplace"),
  page("babysitter-nanny", "chennai", "marketplace"), page("babysitter-nanny", "pune", "marketplace"), page("babysitter-nanny", "kolkata", "marketplace"), page("babysitter-nanny", "ahmedabad", "marketplace"),
  page("elder-care", "mumbai", "marketplace"), page("elder-care", "delhi-ncr", "marketplace"), page("elder-care", "bengaluru", "marketplace"), page("elder-care", "hyderabad", "marketplace"),
  page("elder-care", "chennai", "marketplace"), page("elder-care", "pune", "marketplace"), page("elder-care", "kolkata", "marketplace"), page("elder-care", "ahmedabad", "marketplace"),
  page("patient-care", "mumbai", "marketplace"), page("patient-care", "delhi-ncr", "marketplace"), page("patient-care", "bengaluru", "marketplace"), page("patient-care", "hyderabad", "marketplace"),
  page("patient-care", "chennai", "marketplace"), page("patient-care", "pune", "marketplace"), page("patient-care", "kolkata", "marketplace"), page("patient-care", "ahmedabad", "marketplace"),
  // On-demand — book by the hour
  page("maid", "mumbai", "onDemand"), page("maid", "delhi-ncr", "onDemand"), page("maid", "bengaluru", "onDemand"), page("maid", "hyderabad", "onDemand"),
  page("maid", "chennai", "onDemand"), page("maid", "pune", "onDemand"), page("maid", "kolkata", "onDemand"), page("maid", "ahmedabad", "onDemand"),
  page("cook", "mumbai", "onDemand"), page("cook", "delhi-ncr", "onDemand"), page("cook", "bengaluru", "onDemand"), page("cook", "hyderabad", "onDemand"),
  page("cook", "chennai", "onDemand"), page("cook", "pune", "onDemand"), page("cook", "kolkata", "onDemand"), page("cook", "ahmedabad", "onDemand"),
  page("babysitter-nanny", "mumbai", "onDemand"), page("babysitter-nanny", "delhi-ncr", "onDemand"), page("babysitter-nanny", "bengaluru", "onDemand"), page("babysitter-nanny", "hyderabad", "onDemand"),
  page("babysitter-nanny", "chennai", "onDemand"), page("babysitter-nanny", "pune", "onDemand"), page("babysitter-nanny", "kolkata", "onDemand"), page("babysitter-nanny", "ahmedabad", "onDemand"),
  page("elder-care", "mumbai", "onDemand"), page("elder-care", "delhi-ncr", "onDemand"), page("elder-care", "bengaluru", "onDemand"), page("elder-care", "hyderabad", "onDemand"),
  page("elder-care", "chennai", "onDemand"), page("elder-care", "pune", "onDemand"), page("elder-care", "kolkata", "onDemand"), page("elder-care", "ahmedabad", "onDemand"),
  page("patient-care", "mumbai", "onDemand"), page("patient-care", "delhi-ncr", "onDemand"), page("patient-care", "bengaluru", "onDemand"), page("patient-care", "hyderabad", "onDemand"),
  page("patient-care", "chennai", "onDemand"), page("patient-care", "pune", "onDemand"), page("patient-care", "kolkata", "onDemand"), page("patient-care", "ahmedabad", "onDemand"),
];
