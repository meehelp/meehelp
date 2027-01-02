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
        question: "Is MeeHelp a maid agency in Mumbai?",
        answer:
          "No. MeeHelp is an app where you see helpers near your building, contact them yourself with a contact plan and hire the one you choose. There is no placement agency fee, and you agree the salary with the helper.",
      },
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
        question: "Is MeeHelp a maid agency in Delhi, Gurgaon or Noida?",
        answer:
          "No. In the MeeHelp app you look at helpers near your address, buy a contact plan, and call the ones you like. Nobody is sent to you by an agency. There is no placement agency fee, and the salary is between you and the helper.",
      },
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
        question: "Do I need a maid agency in Bangalore to find help?",
        answer:
          "Not with MeeHelp. You search near your apartment in the app, use a contact plan to speak to helpers, and hire directly. There is no placement agency fee. Ask about experience and see the original ID yourself before the first day.",
      },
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
  "cook/delhi-ncr/marketplace": {
    headline: "Hire a cook for your home in Delhi, Gurugram or Noida",
    introduction: [
      "A cook for your home comes at a fixed time and makes the meals your family eats every day. Before you call anyone, settle three things: which meals, how many people, and whether you want a morning visit, an evening visit or both. Two visits a day suit a cook who lives close by.",
      "In the MeeHelp app, add your address and the number of people at home, and see cooks near you with their distance in km. Call the ones you like, ask for a trial meal, and agree the timings and the monthly salary with the cook yourself.",
    ],
    points: [
      "Lunch boxes and breakfast before the school bus and the office cab",
      "Rotis and a fresh dinner made in the evening, not kept from the morning",
      "Two visits a day for a family with older parents at home",
    ],
    localFaqs: [
      {
        question: "How much does a cook for home charge per month in Delhi, Noida or Gurgaon?",
        answer:
          "There is no fixed rate, and MeeHelp doesn't set one. The number of people, the meals, the visits a day and the days a week change it most. Tell each cook the same details, so you can compare what they ask, and agree one monthly amount after the trial meal.",
      },
      {
        question: "Should the cook come once or twice a day?",
        answer:
          "Once is enough for breakfast and lunch boxes, or for dinner. Fresh food at both ends of the day means two visits, and that only works well when the cook lives near your home. Ask which other homes they cook in and at what times.",
      },
      {
        question: "Can I hire a cook who also does the dishes and cleaning?",
        answer:
          "Some people do both. Say so in the first call and agree the extra time, because cooking for four people already fills a visit. For the full cleaning of a large floor, a separate maid is usually easier.",
      },
      {
        question: "What should I check on the trial day?",
        answer:
          "Watch how they keep the kitchen and their hands clean, how much oil and spice they use, and whether the meal is ready on time. Tell them about allergies and food you do not eat before they start, and pay for the trial.",
      },
    ],
    localCta: {
      heading: "Find a cook near your home in Delhi NCR",
      body: "Download the MeeHelp app to see cooks in Delhi, Gurugram or Noida near your address and contact them directly.",
    },
    seo: {
      title: "Cook for Home in Delhi, Gurgaon & Noida – Hire a Cook | MeeHelp",
      description:
        "Hire a cook for your home in Delhi, Gurugram or Noida. See cooks near your address, ask for a trial meal and agree the timings and monthly salary yourself.",
    },
  },
  "babysitter-nanny/mumbai/marketplace": {
    headline: "Find a babysitter or nanny in Mumbai for the hours you are away",
    introduction: [
      "In Mumbai the office day often includes an hour or more of travel at each end, so a child may need someone from early morning until a parent is back. Count the hours from the time you leave to the time you are home, then add half an hour for a late train.",
      "On MeeHelp you can look for a babysitter or baby caretaker near your address in Mumbai, Thane or Navi Mumbai. Call the people you like, meet them with your child, and agree the hours, the work and the salary with them yourself.",
    ],
    points: [
      "Someone at home from the time you leave until you are back from work",
      "A few hours in the afternoon, between school or creche and the evening",
      "A live-in nanny when both parents work long or changing hours",
    ],
    localFaqs: [
      {
        question: "How much does a nanny or babysitter charge in Mumbai?",
        answer:
          "There is no fixed rate. The hours each day, your child's age, the number of children and whether the nanny lives in change it most. Agree one monthly amount that covers all of it, and write down what it includes.",
      },
      {
        question: "Can I have a live-in nanny in a small flat?",
        answer:
          "Yes, if you can offer a proper place to sleep, somewhere to keep their things, meals and time off. Say what space you have in the first call. If you cannot offer that, choose part-time with longer hours, so the nanny goes home at night.",
      },
      {
        question: "Can the nanny take my child down to the building's play area?",
        answer:
          "Agree this clearly. Say where they may go, for how long and who else may meet the child. Tell the security staff who your nanny is, and ask the nanny to keep their phone with them.",
      },
      {
        question: "Is a baby caretaker the same as a nanny?",
        answer:
          "People use both words. What matters is the work: feeding, bathing, sleep and play for your child. Choose baby care in the app, not housework, so you see people who look after children.",
      },
    ],
    localCta: {
      heading: "Find a babysitter near you in Mumbai",
      body: "Download the MeeHelp app to see babysitters and nannies near your address and contact them directly.",
    },
    seo: {
      title: "Babysitter in Mumbai – Find a Nanny Near You | MeeHelp",
      description:
        "Find a babysitter, nanny or baby caretaker in Mumbai, Thane or Navi Mumbai. Call them yourself, meet them with your child and agree hours and salary.",
    },
  },
  "babysitter-nanny/delhi-ncr/marketplace": {
    headline: "Find a nanny or babysitter in Delhi, Gurugram or Noida",
    introduction: [
      "Parents in Delhi NCR often want one of two things: someone for the working day, or a nanny who lives in. Decide which one first. It changes who you call, what you offer and how much room you need at home.",
      "MeeHelp shows babysitters and nannies near your address with their distance in km. Call a few, meet them at home with your child, and agree the hours, the time off and the salary directly.",
    ],
    points: [
      "A nanny for the working day who goes home in the evening",
      "A live-in nanny for a toddler when both parents work",
      "Someone to meet the school van and stay until you are home",
    ],
    localFaqs: [
      {
        question: "Can I find a full-time nanny in Gurgaon or Noida?",
        answer:
          "Choose full-time in the app for a nanny who lives in, or part-time with 8, 10 or 12 hours for someone who goes home. Who is available depends on the people near your address, so look again after a few days if the list is short.",
      },
      {
        question: "How much does a nanny charge in Delhi NCR?",
        answer:
          "There is no fixed rate, and MeeHelp doesn't set one. Tell each nanny your child's age, the hours, the days and any other work, and ask what they would want for exactly that. It makes the answers easy to compare.",
      },
      {
        question: "Can the nanny collect my child from the school bus or van?",
        answer:
          "Yes, if you both agree it. Show them the stop, tell the school or the van driver who will come, and share the nanny's name and phone number. Do it together for the first few days.",
      },
      {
        question: "Should a nanny also do housework?",
        answer:
          "Keep it to your child's things: their clothes, bottles, room and meals. A nanny who is washing the floor is not watching your child. If you need both, hire a maid for the house.",
      },
    ],
    localCta: {
      heading: "Find a nanny near your home in Delhi NCR",
      body: "Download the MeeHelp app to see nannies and babysitters in Delhi, Gurugram or Noida and contact them directly.",
    },
    seo: {
      title: "Babysitter & Nanny in Delhi, Gurgaon & Noida | MeeHelp",
      description:
        "Find a babysitter or nanny in Delhi, Gurugram or Noida, for the working day or living in. Call them yourself and agree hours, rest days and salary.",
    },
  },
  "babysitter-nanny/bengaluru/marketplace": {
    headline: "Find a nanny in Bengaluru for a parent who works from home",
    introduction: [
      "Many parents in Bengaluru (Bangalore) work from home for part of the week and still cannot watch a small child during calls. A nanny who comes for fixed hours lets you work in the next room and be there when your child needs you.",
      "In the MeeHelp app you see nannies and babysitters near your address. Ask about the children they have looked after, meet them at home, and agree the hours, the work and the salary with them yourself.",
    ],
    points: [
      "Four to eight hours on weekdays while you take calls at home",
      "The hours between daycare closing and the end of your working day",
      "Care at home for a baby who is too young for daycare",
    ],
    localFaqs: [
      {
        question: "How much does a nanny cost in Bangalore?",
        answer:
          "There is no fixed rate. It depends on the hours, the days, your child's age and whether the nanny lives in. Ask three or four people for the same hours and work, and agree one monthly amount with the one you choose.",
      },
      {
        question: "How do I share the work with a nanny when I am at home?",
        answer:
          "Decide who does what before the first day: meals, naps, baths and outdoor time. Tell your child who to go to during your calls, and give the nanny a clear sign for when you should not be disturbed.",
      },
      {
        question: "Which language will the nanny speak with my child?",
        answer:
          "Ask in the first call. Profiles in the app show whether a helper speaks, reads or writes English. Ask about Kannada, Tamil, Telugu, Hindi or any other language your family uses at home.",
      },
      {
        question: "Nanny or daycare: which is better for a baby?",
        answer:
          "It depends on your hours, your child and your budget. A nanny comes to your home and follows your child's own routine. A daycare has other children and fixed timings. Some families use daycare and a nanny for the hours around it.",
      },
    ],
    localCta: {
      heading: "Find a nanny near your apartment",
      body: "Download the MeeHelp app to see nannies and babysitters near your address in Bengaluru and contact them directly.",
    },
    seo: {
      title: "Nanny in Bangalore (Bengaluru) – Find a Babysitter | MeeHelp",
      description:
        "Find a nanny or babysitter in Bangalore for weekdays at home, after daycare or living in. Call them yourself, meet them and agree hours and salary.",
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
