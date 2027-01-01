import type { SalaryGuide, SalaryRange } from "@/lib/content/types";

/**
 * SALARY GUIDES (SEO batch 1B) — informational pages about what households
 * pay a helper, which link on to the matching marketplace city page.
 *
 * Rules (enforced by tests and `npm run seo`):
 *   - Ranges are indicative MARKET figures, a rounded band informed by several
 *     current published sources and approved by the business (cross-checked,
 *     October 2026). They are never MeeHelp prices, never "average" figures and
 *     never legal, government or minimum rates — the disclosure says so, and is
 *     the only place those words may appear.
 *   - Rupee figures appear only on the guide page, and only these ranges.
 *   - MeeHelp's own charges (contact plans) are linked, never quoted here.
 *   - {year}, {reviewed} and {range:<key>} tokens are filled in by
 *     src/lib/content/salary-guides.ts, so the year and ranges are updated in one place.
 *   - Publishing needs a current evidenceReviewedOn date in the guide's year.
 */
export const salaryGuides: SalaryGuide[] = [
  {
    slug: "maid-salary",
    service: "maid",
    city: "mumbai",
    year: 2026,
    evidenceReviewedOn: "2026-10-22",
    name: "Maid Salary in Mumbai",
    headline: "Maid salary in Mumbai: what families may pay in {year}",
    intro: [
      "There is no single maid rate in Mumbai. What a household pays depends on how many hours the helper works, which tasks are included, how many days a week, and whether the helper goes home each day or lives in. Pin those down first, then compare salaries.",
      "As a rough guide for {year}: {range:part-time} a month for part-time help, {range:full-time-live-out} for a full-time maid who goes home each evening, and {range:live-in} for a live-in maid.",
    ],
    ranges: [
      { key: "part-time", arrangement: "Part-time maid / household help", min: 4500, max: 9000 },
      { key: "full-time-live-out", arrangement: "Full-time live-out maid", min: 14000, max: 22000 },
      { key: "live-in", arrangement: "Live-in maid", min: 18000, max: 28000, openEnded: true },
    ],
    disclosure:
      "These are indicative Mumbai market ranges, not fixed MeeHelp rates or guaranteed quotes. They are not averages, government rates or statutory minimum wages. Actual salary is agreed between the household and helper and can vary substantially with working hours, duties, experience, locality and household requirements.",
    sections: [
      {
        id: "part-time",
        title: "Part-time maid salary in Mumbai",
        rangeKey: "part-time",
        paragraphs: [
          "Most part-time house help in Mumbai works a fixed slot each day, often an hour or two in the morning, and moves between several flats in the same building or lane. The salary pays for that slot and the work agreed for it.",
          "A one-task arrangement, such as only jhadu-pocha or only dishes, is usually paid quite differently from a slot that covers sweeping, mopping, dishes and dusting together. Laundry or ironing on top takes more time and is usually paid for.",
          "The range is a guide, not a rule. A small flat with one task can sit below it; a large home with several tasks can sit above it.",
        ],
      },
      {
        id: "full-time",
        title: "Full-time live-out maid salary",
        rangeKey: "full-time-live-out",
        paragraphs: [
          "A full-time live-out maid comes in the morning and goes home in the evening, and usually covers most of the day's household work.",
          "\"Full-time\" means different things to different families. For one it is eight or more hours, for another a long morning. A four-hour slot is part-time, whatever it is called, so agree the actual start and finish times, the weekly off and the tasks rather than relying on the label.",
        ],
      },
      {
        id: "live-in",
        title: "Live-in maid salary (the \"24-hour maid\")",
        rangeKey: "live-in",
        paragraphs: [
          "A live-in maid stays in your home and helps through the day. When people search for a \"24-hour maid\", this is usually the arrangement they mean: someone who lives in, not someone who works for 24 hours straight. Working hours, rest time, meals and a weekly off still need to be agreed.",
          "Because the helper lives with you, tell them what room or space, meals and time off you can offer before you talk about salary.",
          "If the role also includes cooking, looking after a child or an older parent, or a much wider set of responsibilities, expect the salary to be higher than for cleaning alone.",
        ],
      },
      {
        id: "factors",
        title: "What changes the salary",
        paragraphs: ["Two families can pay very different amounts for help they both call \"a maid\". These are the things that move the figure:"],
        bullets: [
          "Hours per day — the biggest single factor",
          "Days per week, and how many days off",
          "Which cleaning tasks are included: sweeping, mopping, dusting, bathrooms",
          "Dishes",
          "Laundry, and whether it is by machine or by hand",
          "Ironing",
          "Cooking",
          "Looking after a child, an older person or someone unwell",
          "How many people live in the home",
          "The size of the home: number of rooms and bathrooms",
          "The helper's experience",
          "The locality",
          "How far the helper has to travel",
          "The time of the slot: early-morning and evening slots are often in demand",
          "For live-in help: the accommodation and meals provided",
        ],
      },
      {
        id: "by-work",
        title: "Salary by the work included",
        paragraphs: [
          "Moving down this list usually means more time each day, and so a higher salary. There is no fixed rupee amount for any one task: agree a total for the whole arrangement with the helper.",
        ],
        bullets: [
          "Sweeping and mopping only",
          "Sweeping, mopping and dishes",
          "All-round cleaning, including bathrooms and dusting",
          "Cleaning plus laundry and ironing",
          "Cleaning plus cooking",
          "Cleaning plus looking after a child or an older parent",
        ],
      },
      {
        id: "locality",
        title: "How locality and travel affect what helpers ask",
        paragraphs: [
          "Salaries differ across Mumbai, Thane and Navi Mumbai, but there isn't a reliable figure for each neighbourhood, so this guide doesn't give one.",
          "Travel usually matters more than the area name. A helper who already works in your society, or lives nearby, can keep a fixed slot more easily than someone who commutes by train or bus, and a long commute limits which slots they can offer.",
          "In many buildings the early-morning slots fill first, so a helper's free slots can affect what they ask.",
        ],
      },
      {
        id: "agree",
        title: "What to agree before you hire",
        paragraphs: ["Comparing salaries only makes sense once you know what you are paying for. Agree these with the helper, in writing if you can:"],
        bullets: [
          "Start and finish time, and the days of the week",
          "Exactly which tasks, room by room",
          "Live-out or live-in, and for live-in help the room, meals, rest hours and time off",
          "Whether cooking or looking after a child or an older parent is part of the role",
          "The weekly off and leave",
          "The monthly salary, how and when it is paid, and when it will be reviewed",
          "What happens on days the helper can't come",
          "The notice period on either side",
        ],
      },
    ],
    methodology: [
      "The ranges in the table are a rounded, indicative band informed by several current published sources on maid salaries in Mumbai: marketplace and agency price and salary guides, salary data published for Mumbai localities, salary expectations listed by individual live-in helpers, and a placement-based salary-trend report. No single source is treated as authoritative, and the table does not reproduce any one source's figures.",
      "The ranges describe what households and helpers in Mumbai agree in the market. They are not MeeHelp rates, not quotes, and not legal advice. For questions about your obligations as an employer, ask a qualified adviser.",
      "Evidence last reviewed: {reviewed}.",
    ],
    sources: [
      { name: "MyBuddyMaid", usedFor: "Current maid pricing published for Mumbai." },
      {
        name: "Helpers Near Me",
        usedFor: "Current salary data published for part-time maids in Mumbai, and for live-in maids in Mumbai localities.",
        links: [
          { href: "https://helpersnearme.com/jobs/en/part-time-maid-mumbai-maharashtra", label: "Part-time maid, Mumbai" },
          { href: "https://helpersnearme.com/jobs/en/live-in-maid-thane-mumbai", label: "Live-in maid, Thane" },
        ],
      },
      { name: "TrustedMaid", usedFor: "Current Mumbai pricing, and its salary guide with wage grids by suburb and shift." },
      { name: "BookMyBai", usedFor: "Salary expectations on current profiles of live-in helpers in Mumbai." },
      { name: "MyHelperIndia", usedFor: "Its 2026 domestic-helper salary-trend report, based on placement data." },
    ],
    faqs: [
      {
        question: "How much does a maid cost in Mumbai?",
        answer:
          "It depends on the arrangement. As an indicative guide for {year}: {range:part-time} a month for part-time help, {range:full-time-live-out} for a full-time maid who goes home each evening, and {range:live-in} for a live-in maid. Hours, tasks and whether the helper lives in make the biggest difference.",
      },
      {
        question: "What is the salary of a 24-hour maid in Mumbai?",
        answer:
          "A \"24-hour maid\" usually means a live-in maid, for whom an indicative range is {range:live-in} a month. It doesn't mean 24 hours of work: agree working hours, rest time and a weekly off with the helper.",
      },
      {
        question: "Is there one fixed maid rate in Mumbai?",
        answer:
          "No. The ranges on this page are indicative market figures, not fixed rates and not rates set by MeeHelp. The salary is agreed between your household and the helper.",
      },
      {
        question: "Does a MeeHelp contact plan include the maid's salary?",
        answer:
          "No. A contact plan covers getting in touch with helpers through MeeHelp. The helper's salary is separate: with Find & Hire, you agree it and pay it directly to the helper.",
      },
      {
        question: "How up to date are these figures?",
        answer: "The ranges were last checked in {reviewed} against several current published sources, and are reviewed again when the market moves.",
      },
    ],
    seo: {
      title: "Maid Salary in Mumbai {year}: Part-Time, Full-Time & Live-In",
      description:
        "See indicative maid salary and charges in Mumbai for part-time, full-time and live-in help in {year}, plus the factors that affect what families may pay.",
    },
    publishStatus: "published",
    updatedAt: "2026-10-22",
  },
  // Drafts of 1 January 2027, in review. The business must approve the ranges before publishing.
  // Bengaluru: also check the current Karnataka wage notification for domestic work before release.
  {
    slug: "maid-salary",
    service: "maid",
    city: "delhi-ncr",
    year: 2027,
    evidenceReviewedOn: "2027-01-01",
    name: "Maid Salary in Delhi NCR",
    headline: "Maid salary in Delhi NCR: what families may pay in {year}",
    intro: [
      "A maid in Delhi NCR may be asked to clean a two-room flat in an hour or a house on three floors in half a day. That is why two neighbours can pay very different salaries. Start with the hours your home really needs.",
      "As a rough guide for {year}: {range:part-time} a month for part-time help of about two to four hours a day, {range:full-time-live-out} for a full-time maid who goes home each evening, and {range:live-in} for a live-in maid.",
    ],
    ranges: [
      { key: "part-time", arrangement: "Part-time maid / household help", min: 4000, max: 11000 },
      { key: "full-time-live-out", arrangement: "Full-time live-out maid", min: 12000, max: 20000 },
      { key: "live-in", arrangement: "Live-in maid", min: 16000, max: 25000, openEnded: true },
    ],
    disclosure:
      "These are indicative Delhi NCR market ranges, not fixed MeeHelp rates or guaranteed quotes. They are not averages, government rates or statutory minimum wages. Actual salary is agreed between the household and helper and can vary substantially with working hours, duties, experience, locality and household requirements.",
    sections: [
      {
        id: "part-time",
        title: "Part-time maid salary in Delhi NCR",
        rangeKey: "part-time",
        paragraphs: [
          "The low end is usually a short daily visit for one or two jobs, such as sweeping and mopping. The high end is closer to four hours with dishes, dusting and bathrooms.",
          "Ask for the salary for the visit, not for each job. A price for every task adds up quickly and leads to arguments about what was included.",
        ],
      },
      {
        id: "full-time",
        title: "Full-time maid who goes home",
        rangeKey: "full-time-live-out",
        paragraphs: [
          "This is someone who stays for most of the day, often eight to ten hours, and leaves in the evening. In the MeeHelp app, choose part-time and then 8, 10 or 12 hours, because full-time in the app means living in.",
          "Cooking for the family or looking after a child on top of cleaning takes the salary towards the higher end.",
        ],
      },
      {
        id: "live-in",
        title: "Live-in maid, also called a 24-hour maid",
        rangeKey: "live-in",
        paragraphs: [
          "A live-in maid stays in your home. It is not someone who works for 24 hours. They need set working hours, unbroken sleep, meals and a weekly day off.",
          "The salary is paid on top of food and a place to sleep. Caring for a baby or an older parent, or cooking for a large family, can take it above this range.",
        ],
      },
      {
        id: "homes",
        title: "Flats, builder floors and houses",
        paragraphs: [
          "In Delhi NCR the type of home changes the work more than the address does.",
        ],
        bullets: [
          "A flat in a society: one level, a lift, and a gate pass to arrange",
          "A builder floor: often a separate staircase, a terrace and balconies to sweep",
          "A house on several floors: count the bathrooms and the stairs, and agree which floors are daily",
          "Dust: say whether windows, balconies and the car porch are part of the work",
        ],
      },
      {
        id: "areas",
        title: "Delhi, Gurugram, Noida, Ghaziabad and Faridabad",
        paragraphs: [
          "Published guides usually show higher salaries in parts of Gurugram and South Delhi than elsewhere in the region. They do not agree on how much higher, so this page does not give a figure for each area.",
          "Travel matters just as much. Someone who walks to your home can take a short morning visit. Someone who crosses the city needs longer hours to make the journey worthwhile.",
        ],
      },
      {
        id: "compare",
        title: "How to compare what people ask for",
        paragraphs: [
          "Give three or four people the same list, then compare.",
        ],
        bullets: [
          "The number of floors, rooms and bathrooms",
          "The number of people at home and how many dishes that means",
          "Arrival time and leaving time",
          "Days a week, and the weekly day off",
          "Work that is not daily, such as windows, fans and laundry",
          "Who pays for travel, tea and meals during a long day",
        ],
      },
      {
        id: "agree",
        title: "Before you say yes",
        paragraphs: [
          "Write down the salary, the payment date, leave, the notice period and when you will talk about the salary again. Ask what happens in the weeks when they travel home.",
        ],
      },
    ],
    methodology: [
      "The ranges in the table are a rounded, indicative band informed by several current published sources on maid salaries in Delhi NCR: pricing guides from two placement agencies in Delhi, and salary expectations published for Gurugram and Greater Noida on a helper listing site. No single source is treated as authoritative, and the table does not reproduce any one source's figures.",
      "Most of these sources are agencies or hiring platforms that earn from placements, so read the figures as a guide for a first conversation, not as a quote. They are not MeeHelp rates and not legal advice. For questions about your obligations as an employer, ask a qualified adviser.",
      "Evidence last reviewed: {reviewed}.",
    ],
    sources: [
      { name: "Urmi Group", usedFor: "Its 2026 salary guide for Delhi NCR, based on its own placements, by part-time, full-time and live-in work." },
      { name: "Maid Delhi", usedFor: "Its 2026 Delhi salary guide by hours a day." },
      { name: "Helpers Near Me", usedFor: "Salary expectations published in 2026 for full-day maids in Gurugram and live-in maids in Gurugram and Greater Noida." },
    ],
    faqs: [
      {
        question: "How much does a maid cost in Delhi, Gurgaon or Noida?",
        answer:
          "As an indicative guide for {year}: {range:part-time} a month for part-time help, {range:full-time-live-out} for a full-time maid who goes home, and {range:live-in} for a live-in maid. The size of your home and the hours change it most.",
      },
      {
        question: "What is the salary of a 24-hour maid in Delhi?",
        answer:
          "A \"24-hour maid\" means a live-in maid, for whom an indicative range is {range:live-in} a month, with food and a place to sleep on top. They need rest, sleep and a weekly day off like anyone else.",
      },
      {
        question: "How much should I pay a maid for two hours a day?",
        answer:
          "Expect something in the lower part of the part-time range of {range:part-time}. Ask each person what they want for your exact list of work, because two hours of dishes and floors is different from two hours of deep cleaning.",
      },
      {
        question: "Do maids in Gurgaon ask for more than in Delhi?",
        answer:
          "Often, in some sectors. It also depends on how far they travel and how long the visit is. Speak to people who already work near your society before you decide on a budget.",
      },
      {
        question: "Does a MeeHelp contact plan include the maid's salary?",
        answer:
          "No. A contact plan lets you get in touch with helpers. The salary is separate: you agree it with the helper and pay them directly.",
      },
    ],
    seo: {
      title: "Maid Salary in Delhi NCR {year}: Delhi, Gurgaon & Noida",
      description:
        "Indicative maid salary and charges in Delhi, Gurgaon and Noida in {year} for part-time, full-time and live-in help, and how home size and hours change them.",
    },
    publishStatus: "review",
    updatedAt: "2027-01-01",
  },
  {
    slug: "maid-salary",
    service: "maid",
    city: "bengaluru",
    year: 2027,
    evidenceReviewedOn: "2027-01-01",
    name: "Maid Salary in Bangalore (Bengaluru)",
    headline: "Maid salary in Bangalore (Bengaluru): what families may pay in {year}",
    intro: [
      "In Bengaluru the same person is often asked to clean and cook, and that changes the salary more than anything else. Decide whether you want one helper for both or two helpers for shorter visits, then compare.",
      "As a rough guide for {year}: {range:part-time} a month for part-time help of about two to four hours a day, {range:full-time-live-out} for a full-time maid who goes home each evening, and {range:live-in} for a live-in maid.",
    ],
    ranges: [
      { key: "part-time", arrangement: "Part-time maid / household help", min: 6000, max: 14000 },
      { key: "full-time-live-out", arrangement: "Full-time live-out maid", min: 16000, max: 22000 },
      { key: "live-in", arrangement: "Live-in maid", min: 18000, max: 30000 },
    ],
    disclosure:
      "These are indicative Bengaluru market ranges, not fixed MeeHelp rates or guaranteed quotes. They are not averages, government rates or statutory minimum wages. Actual salary is agreed between the household and helper and can vary substantially with working hours, duties, experience, locality and household requirements.",
    sections: [
      {
        id: "part-time",
        title: "Part-time maid charges in Bangalore",
        rangeKey: "part-time",
        paragraphs: [
          "This range is for a daily visit that covers several jobs, such as sweeping, mopping and dishes. A very short visit for one job can cost less, mainly when the person already works in your building.",
          "Adding even a simple meal needs more time. Ask for a salary with cooking and a salary without it, and compare.",
        ],
      },
      {
        id: "full-time",
        title: "Full-time maid who goes home",
        rangeKey: "full-time-live-out",
        paragraphs: [
          "This is about eight to ten hours a day. In the MeeHelp app, choose part-time and then 8, 10 or 12 hours, because full-time in the app means living in.",
          "Cleaning only sits lower in the range. Cleaning and cooking for a family of four sits higher.",
        ],
      },
      {
        id: "live-in",
        title: "Live-in maid, also called a 24-hour maid",
        rangeKey: "live-in",
        paragraphs: [
          "A live-in maid stays with your family and has working hours like anyone else, with rest, sleep, meals and a weekly day off. Nobody works for 24 hours.",
          "You provide food and a proper place to sleep as well as the salary. Say what room you can offer in the first call, because it decides who will say yes.",
        ],
      },
      {
        id: "one-or-two",
        title: "One helper for everything, or two?",
        paragraphs: [
          "Both can work. This is how they differ in daily life.",
        ],
        bullets: [
          "One person for cleaning and cooking: one salary and one schedule, but a longer visit",
          "A cook and a maid: two shorter visits, and help on the days when one of them is away",
          "Cleaning on alternate days and cooking every day: agree the days clearly, or both will slip",
          "Help with a child: hire for that alone, because it needs full attention",
        ],
      },
      {
        id: "timing",
        title: "Why the time of day matters",
        paragraphs: [
          "Many families want the hour before office and school, so helpers can choose between homes at that time. If you work from home, a visit from late morning is easier to fill and leaves you more people to choose from.",
          "Traffic makes short distances slow. Someone who lives within walking distance can come twice a day. Someone who takes two buses cannot.",
        ],
      },
      {
        id: "compare",
        title: "Work that changes the salary",
        paragraphs: [
          "Mention all of these in the first call.",
        ],
        bullets: [
          "The number of bedrooms, bathrooms and balconies",
          "How many people eat at home, and how many meals",
          "Washing by machine or by hand, and ironing",
          "Pets at home",
          "Days a week, and the weekly day off",
          "Whether you need them on days when you are travelling",
        ],
      },
      {
        id: "agree",
        title: "Before you say yes",
        paragraphs: [
          "Write down the salary, the payment date, leave and the notice period. Ask when they usually go to their home town, and plan for those weeks together.",
        ],
      },
    ],
    methodology: [
      "The ranges in the table are a rounded, indicative band informed by several current published sources on maid salaries in Bengaluru: price guides from two hiring platforms, a local placement agency and a neighbourhood services guide. No single source is treated as authoritative, and the table does not reproduce any one source's figures.",
      "Most of these sources are agencies or hiring platforms that earn from placements, so read the figures as a guide for a first conversation, not as a quote. They are not MeeHelp rates and not legal advice. For questions about your obligations as an employer, ask a qualified adviser.",
      "Evidence last reviewed: {reviewed}.",
    ],
    sources: [
      { name: "MyBuddyMaid", usedFor: "Its 2026 guide to domestic help salaries in Bangalore." },
      { name: "EzyHelpers", usedFor: "Its 2026 guide to full-time, part-time and live-in maid salaries in Bangalore." },
      { name: "LocalSaathi", usedFor: "Its guide to what families in Bangalore pay, for direct hiring and through agencies." },
      { name: "All India Maid Services", usedFor: "Its guide to the cost of a full-time maid in Bangalore." },
    ],
    faqs: [
      {
        question: "How much does a maid cost in Bangalore?",
        answer:
          "As an indicative guide for {year}: {range:part-time} a month for part-time help, {range:full-time-live-out} for a full-time maid who goes home, and {range:live-in} for a live-in maid. Cooking, hours and the size of your home change it most.",
      },
      {
        question: "What does a maid charge for cleaning and cooking together?",
        answer:
          "Usually more than for cleaning alone, because the visit is longer. Ask each person for two amounts, with cooking and without it. Two hours is rarely enough for a full meal, dishes and floors.",
      },
      {
        question: "What is the salary of a live-in maid in Bangalore?",
        answer:
          "An indicative range is {range:live-in} a month, with food and a place to sleep on top. It depends on the work, the number of people at home and the helper's experience.",
      },
      {
        question: "How much is a part-time maid for two hours a day?",
        answer:
          "Expect something in the lower part of the part-time range of {range:part-time} for daily cleaning and dishes. Say exactly how many rooms and bathrooms you have before you ask.",
      },
      {
        question: "Does a MeeHelp contact plan include the maid's salary?",
        answer:
          "No. A contact plan lets you get in touch with helpers. The salary is separate: you agree it with the helper and pay them directly.",
      },
    ],
    seo: {
      title: "Maid Salary in Bangalore {year}: Part-Time, Full-Time, Live-In",
      description:
        "Indicative maid salary and charges in Bangalore (Bengaluru) in {year} for part-time, full-time and live-in help, and what cleaning with cooking changes.",
    },
    publishStatus: "review",
    updatedAt: "2027-01-01",
  },
];

/** Every rupee figure a guide may show (its range ends). */
export const salaryFigures = (guide: SalaryGuide): number[] => guide.ranges.flatMap((r: SalaryRange) => [r.min, r.max]);
