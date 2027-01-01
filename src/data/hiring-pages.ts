/**
 * HIRING PAGES (marketplace): one page per way of hiring that people search
 * for by name and that no service hub answers in full.
 *
 * /full-time-maid/ owns "full-time maid", "24-hour maid", "live-in maid" and
 * "permanent maid". /maid/ keeps "maid near me". In the app, full-time help is
 * live-in help (evidence mkt.full-time-live-in); part-time help is 2 to 12
 * hours a day, so a helper who goes home at night is hired as part-time.
 *
 * /how-to-hire-a-maid/ owns the "how to" searches: how to find or hire a maid,
 * without an agency, questions to ask, a simple agreement, police verification.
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
    jump: "Full-time or part-time?",
    appTitle: "Find a full-time maid in the MeeHelp app",
    headline: "Find a full-time or live-in maid for your home",
    intro: [
      "A full-time maid on MeeHelp is a helper who lives in your home. Many families call this a 24-hour maid or a permanent maid.",
      "You look at helpers near you in the app, call the ones you like, and agree the work, the salary and the time off with them yourself.",
    ],
    comparison: {
      title: "Which one do you need?",
      caption: "Full-time and part-time maids compared",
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
  {
    slug: "how-to-hire-a-maid",
    service: "maid",
    name: "How to hire a maid",
    linkText: "New to this? Read how to hire a maid, step by step",
    jump: "An agency or an app?",
    appTitle: "Find a maid near you in the MeeHelp app",
    headline: "How to hire a maid for your home, step by step",
    intro: [
      "Write down the work and the hours. Speak to three or four people. Meet the one you like, see their original ID and start with a paid trial day. Then write down what you both agreed.",
      "You can find a maid through neighbours, an agency or an app such as MeeHelp. The steps are the same whichever way you choose.",
    ],
    comparison: {
      title: "An agency or an app?",
      caption: "Hiring a maid through an agency and through the MeeHelp app compared",
      columns: ["", "Through an agency", "In the MeeHelp app"],
      rows: [
        ["Who chooses the helper", "The agency suggests people", "You look at helpers near you and choose"],
        ["What you pay to find them", "Often a placement fee. Ask how much, and when", "A contact plan. No placement agency fee"],
        ["Who agrees the salary", "Ask whether you pay the helper or the agency", "You and the helper"],
        ["If it does not work out", "Ask for the replacement terms in writing", "You contact other helpers and choose again"],
      ],
      note: "Ask your neighbours and the security staff in your building first. It costs nothing. The people they know may have no free time slot, so keep a second plan.",
    },
    sections: [
      {
        id: "work",
        title: "1. Write down the work and the hours",
        paragraphs: ["Most disagreements later come from work that nobody mentioned at the start. Make one list before the first call."],
        bullets: [
          "Rooms, bathrooms and floors, and how many people live at home",
          "The work: sweeping, mopping, dishes, dusting, bathrooms, laundry or cooking",
          "What is daily and what is once or twice a week",
          "The time you need them, and how flexible you can be",
          "Part-time for some hours a day, or a helper who lives in",
        ],
      },
      {
        id: "call",
        title: "2. Speak to three or four people",
        paragraphs: ["Tell each person the same things, so you can compare the answers. These questions take about five minutes."],
        bullets: [
          "Which homes do you work in now, and at what times?",
          "How far do you travel, and how do you come?",
          "Which of this work do you do often? Is there any you do not do?",
          "Which day off do you need, and when do you usually travel home?",
          "What salary do you want for this work?",
          "Can I speak to a family you have worked for?",
        ],
      },
      {
        id: "meet",
        title: "3. Meet them and see the original ID",
        paragraphs: [
          "Show them the house and walk through the list room by room. Look at the original ID yourself, and check that the photo and the name match the person in front of you.",
          "Write down the address and the phone number of one family member. Ask before you take a photo of any document, and say why you need it.",
        ],
      },
      {
        id: "trial",
        title: "4. Start with a paid trial day",
        paragraphs: [
          "One or two days show more than any interview. Agree the work, the time and the payment for the trial before it starts, and be at home.",
          "Talk at the end of the day. Ask what was difficult for them too, such as the water timing, the products or the number of dishes.",
        ],
      },
      {
        id: "agreement",
        title: "5. Write down what you agreed",
        paragraphs: ["One page is enough. Read it aloud together, and keep a copy each. It protects both of you."],
        bullets: [
          "Both names, phone numbers and the start date",
          "The work, and what is not part of it",
          "Days, arrival and leaving time, and the weekly day off",
          "The monthly salary, the payment date and how it is paid",
          "Paid leave, and what happens on days they cannot come",
          "How many days' notice each of you gives to stop",
          "When you will talk about the salary again",
        ],
      },
      {
        id: "society",
        title: "6. Arrange the society pass and police verification",
        paragraphs: [
          "Ask your society or building office what it needs, and do it before the first day. Your local police station can tell you how police verification works in your area. Arrange it once you have decided to hire.",
        ],
      },
      {
        id: "stop",
        title: "When to stop and look for someone else",
        paragraphs: ["Say no politely if you see any of these."],
        bullets: [
          "Someone wants money before they have done any work",
          "They will not show an original ID",
          "An agency wants its full fee before you have met the person",
          "The name or the photo does not match",
          "They look under 18. Do not hire a child for housework",
        ],
      },
    ],
    factIds: ["m.hours", "m.distance", "m.profile", "m.contact", "m.outcome"],
    faqs: [
      {
        question: "How do I find a maid for my home?",
        answer:
          "Ask neighbours and your building's security staff first. Then look in an app such as MeeHelp, where you see helpers near your address with their distance in km. Call three or four, meet the one you like and start with a trial day.",
      },
      {
        question: "How can I hire a maid without an agency?",
        answer:
          "Contact helpers yourself. On MeeHelp you choose a helper near you, use a contact plan to speak to them, and agree the work and the salary directly. There is no placement agency fee.",
      },
      {
        question: "What should I ask a maid before hiring?",
        answer:
          "Ask where they work now, how far they travel, which work they do often, which day off they need and what salary they want. Then ask whether you may speak to a family they have worked for.",
      },
      {
        question: "Is police verification needed for a maid?",
        answer:
          "It is a sensible step, and many housing societies ask for it. Your local police station can tell you how it works in your area. The checks MeeHelp makes are listed on this page. They do not replace police verification.",
      },
      {
        question: "How long should the trial be?",
        answer:
          "One or two days is usually enough for cleaning. For cooking or care, take a little longer, because you need to see more than one meal or one afternoon. Pay for every day of the trial.",
      },
      {
        question: "What if the maid stops coming?",
        answer:
          "Call first, because illness and family emergencies happen. Agree in advance how many days' notice you both give. Keep the numbers of one or two other people you liked, so you are not starting again.",
      },
    ],
    seo: {
      title: "How to Hire a Maid for Your Home: 6 Simple Steps | MeeHelp",
      description:
        "How to find and hire a maid for your home: what to write down, questions to ask, ID, a paid trial day, a one-page agreement and police verification.",
    },
    publishStatus: "review",
    updatedAt: "2027-01-01",
  },
];

export const hiringPagePath = (slug: HiringPage["slug"]) => `/${slug}/`;
