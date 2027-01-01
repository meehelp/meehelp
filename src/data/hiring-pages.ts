/**
 * HIRING PAGES (marketplace): one page per way of hiring that people search
 * for by name and that no service hub answers in full.
 *
 * /full-time-maid/ owns "full-time maid", "24-hour maid", "live-in maid" and
 * "permanent maid". /maid/ keeps "maid near me". In the app, full-time help is
 * live-in help (evidence mkt.full-time-live-in); part-time help is 2 to 12
 * hours a day, so a helper who goes home at night is hired as part-time.
 *
 * Rules:
 *   - publishStatus stays "review" until the business publishes the page.
 *   - No amounts: salary ranges live only on the salary guide, prices on /pricing/.
 *   - App mechanics come from src/data/product-facts.ts by id, not typed here.
 *   - A "24-hour maid" lives in. Never suggest that anyone works for 24 hours.
 *   - No replacement, background-check or availability promises. No legal advice.
 */
import type { HiringPage } from "@/lib/content/types";

export const hiringPages: HiringPage[] = [
  {
    slug: "full-time-maid",
    service: "maid",
    name: "Full-time maid",
    linkText: "Looking for a full-time or live-in maid? Read what to agree first",
    headline: "Find a full-time or live-in maid for your home",
    intro: [
      "A full-time maid on MeeHelp is a helper who lives in your home. Many families call this a 24-hour maid or a permanent maid.",
      "You look at helpers near you in the app, call the ones you like, and agree the work, the salary and the time off with them yourself.",
    ],
    comparison: {
      title: "Which one do you need?",
      columns: ["", "Full-time, lives in", "Part-time, goes home"],
      rows: [
        ["Where they stay", "In your home", "In their own home"],
        ["Hours", "Working hours you agree, with rest and sleep", "2, 4, 6, 8, 10 or 12 hours a day"],
        ["Suits", "Help needed at different times of the day", "Work that fits into one fixed slot"],
        ["You need to offer", "A place to sleep, meals and time off", "A fixed time and a clear list of work"],
        ["In the app, choose", "Full-time", "Part-time and the hours"],
      ],
      note: "Want someone all day who goes home at night? Choose part-time and pick 8, 10 or 12 hours.",
    },
    sections: [
      {
        id: "twenty-four-hours",
        title: "What a 24-hour maid does and does not mean",
        paragraphs: [
          "A 24-hour maid lives with you. They do not work for 24 hours. Like anyone else, they need set working hours, unbroken sleep, meals and a weekly day off.",
          "If someone in your home needs help through the night, such as a newborn or an older parent, one person cannot do both the day and the night. Plan for a second helper, or for care at set hours.",
        ],
      },
      {
        id: "agree",
        title: "What to agree before they move in",
        paragraphs: ["Talk about these on the phone first, then write them down for both of you."],
        bullets: [
          "The work: cleaning, dishes, laundry, cooking, or help with a child or parent",
          "The time the day starts and ends, and rest in the afternoon",
          "Where they will sleep and keep their things, and which bathroom they use",
          "Meals",
          "The weekly day off, and leave to visit family",
          "The monthly salary, the date you pay it and how",
          "What happens if either of you wants to stop",
        ],
      },
      {
        id: "first-week",
        title: "Before the first day and in the first week",
        paragraphs: [
          "Meet the person, and the family member they will spend most time with should meet them too. If you want a trial day, agree what it includes and pay for it.",
        ],
        bullets: [
          "See the original ID yourself and keep the address and a family contact",
          "Arrange police verification once you have decided to hire",
          "Tell your society or building office that someone will be living with you",
          "Show them how things work in your home, room by room",
          "Sit down after a week and talk about what to change",
        ],
      },
    ],
    factIds: ["m.hours", "m.prefs.maid", "m.distance", "m.profile", "m.contact", "m.advance"],
    faqs: [
      {
        question: "How do I find a full-time maid near me?",
        answer:
          "In the MeeHelp app, choose maid, then full-time, and add your address. The app lists helpers with their distance in km. Use a contact plan to call the ones you like.",
      },
      {
        question: "What is the difference between a full-time maid and a live-in maid?",
        answer:
          "In the MeeHelp app they are the same: a full-time helper lives in your home. If you want someone for the whole day who goes home at night, choose part-time and 8, 10 or 12 hours.",
      },
      {
        question: "Is a permanent maid the same as a full-time maid?",
        answer:
          "Not always. Some people say permanent for anyone who comes every month, even for two hours a day. Decide whether you want the helper to live in or to go home, and the right choice in the app follows.",
      },
      {
        question: "How much does a full-time maid cost?",
        answer:
          "There is no fixed rate, and MeeHelp does not set one. It depends on the work, the size of your home, the number of people and the helper's experience. You and the helper agree one monthly salary. The contact plan is separate.",
      },
      {
        question: "Is MeeHelp an agency for live-in maids?",
        answer:
          "No. MeeHelp is an app where you contact helpers and hire them yourself. There is no placement agency fee, and no agency stands between you and the helper.",
      },
      {
        question: "Can a full-time maid also cook or look after a child?",
        answer:
          "Ask each helper what they know and are happy to do. If looking after a child is the main work, search for a nanny instead, so you see people who do that.",
      },
      {
        question: "Can I find a live-in maid for only a month?",
        answer:
          "You can ask. Say how long you need help in the first call, because many live-in helpers look for a home where they can stay for longer.",
      },
    ],
    seo: {
      title: "Full-Time Maid: Find a Live-In or 24-Hour Maid | MeeHelp",
      description:
        "Find a full-time, live-in or 24-hour maid near you. See what each means, what to agree before they move in, and contact helpers directly on MeeHelp.",
    },
    publishStatus: "review",
    updatedAt: "2027-01-01",
  },
];

export const hiringPagePath = (slug: HiringPage["slug"]) => `/${slug}/`;
