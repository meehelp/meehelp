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
 * /how-to-hire-a-cook/ and /how-to-hire-a-nanny/ own the same "how to" searches
 * for cooks and nannies: questions to ask, the trial, what to agree. The service
 * hubs keep "cook near me" and "nanny near me".
 *
 * /maid-for-a-day-or-a-month/ answers people who compare help for one day with a
 * regular maid. It names no other company and quotes no price. MeeHelp's own
 * on-demand offer stays off this page: the propositions never share a section.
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
  {
    slug: "how-to-hire-a-cook",
    service: "cook",
    name: "How to hire a cook",
    linkText: "Hiring a cook for the first time? Read the questions to ask and how a trial meal works",
    jump: "Part-time or live-in?",
    appTitle: "Find a cook near you in the MeeHelp app",
    headline: "How to hire a cook for your home",
    intro: [
      "Write down your meals first: how many people, which meals and what time the food should be ready. Then speak to three or four cooks, taste a paid trial meal and agree one monthly salary for all of it.",
      "Taste is the part nobody can check on the phone. So keep the call short, and let the trial meal decide.",
    ],
    comparison: {
      title: "A part-time cook or one who lives in?",
      caption: "A part-time cook and a cook who lives in compared",
      columns: ["", "Part-time, goes home", "Full-time, lives in"],
      rows: [
        ["Meals", "One or two meals at a fixed time", "All the meals of the day, with rest in between"],
        ["Hours", "2, 4, 6, 8, 10 or 12 hours a day", "Working hours you agree, with rest and sleep"],
        ["Suits", "Working couples and small families", "Large families, or people who need food at many times of the day"],
        ["You need to offer", "Ingredients and a fixed time", "Ingredients, a place to sleep, meals and time off"],
        ["Often forgotten", "Who cooks on the weekly day off", "Who cooks when they visit their family"],
      ],
      note: "Two hours is tight for breakfast, lunch and tiffins for a big family. Time one normal day in your own kitchen before you choose the hours.",
    },
    sections: [
      {
        id: "menu",
        title: "1. Write down a normal week of food",
        paragraphs: ["Cooks plan their day around time, not dishes. Seven lines on paper tell them more than “simple home food”."],
        bullets: [
          "The number of people, and how many rotis on a normal day",
          "Which meals, and the time each one should be ready",
          "Vegetarian, eggs or meat, and anything that never enters your kitchen",
          "Allergies and food a doctor has told someone to avoid",
          "Tiffins, and when they must be packed",
          "Who cuts the vegetables, washes the vessels and wipes the stove",
          "Gas, induction or both, and the pots you have",
        ],
      },
      {
        id: "questions",
        title: "2. Ask these questions on the phone",
        paragraphs: ["Ask every cook the same questions. Their answers are easier to compare that way."],
        bullets: [
          "What do you cook most often in the homes you work in now?",
          "For how many people do you cook there, and how long does it take you?",
          "Which food do you not cook or not touch?",
          "What time are you free, and where do you come from before us?",
          "Do you clean the stove and the vessels you used?",
          "Which day off do you need?",
          "What salary would you want for this work?",
        ],
      },
      {
        id: "trial-meal",
        title: "3. Taste a paid trial meal",
        paragraphs: [
          "Ask for the food you eat on an ordinary Tuesday, such as dal, one vegetable, rice and rotis. A special dish tells you little about the next six months.",
          "Agree the payment before the trial, buy the ingredients yourself and stay near the kitchen. Then ask for a second meal on another day if you are still unsure.",
        ],
        bullets: [
          "Is the food ready at the time you agreed?",
          "Are hands, vegetables and the work surface washed first?",
          "How much oil, salt and chilli goes in without asking?",
          "What is left in the pan, and what is thrown away?",
          "How does the kitchen look afterwards?",
        ],
      },
      {
        id: "salary",
        title: "4. Agree the salary for the whole job",
        paragraphs: [
          "There is no standard rate for a home cook. Published figures differ widely, because most of them mix restaurant jobs with work in homes. Compare what three or four cooks near you ask for the same list of work.",
          "These things move the salary most:",
        ],
        bullets: [
          "The number of people and meals",
          "How early or late the meal is",
          "Meat, special diets or many separate dishes",
          "Cutting, washing up and cleaning the stove",
          "The number of days off",
          "How far the cook has to travel",
        ],
      },
      {
        id: "agree",
        title: "5. Write down the rest",
        paragraphs: ["Half a page is enough, with a copy for each of you."],
        bullets: [
          "The salary and the date you pay it",
          "The weekly day off, and how early each of you says so if a day is missed",
          "What happens when guests come, and whether extra people mean extra pay",
          "Who buys the groceries, and how the money is shown",
          "How many days' notice either of you gives to stop",
        ],
      },
    ],
    factIds: ["m.hours", "m.prefs.cook", "m.distance", "m.profile", "m.contact", "m.trial"],
    faqs: [
      {
        question: "How do I find a cook for my home?",
        answer:
          "Ask neighbours who already have a cook first, because a cook who works in your building can often add one more home. Then look in an app such as MeeHelp, where you see cooks near your address and call the ones you like.",
      },
      {
        question: "What questions should I ask a cook before hiring?",
        answer:
          "Ask what they cook most often, for how many people, which food they do not touch, when they are free, whether they wash up and what salary they want. Then arrange a paid trial meal.",
      },
      {
        question: "What should I ask a cook to make in a trial?",
        answer:
          "An everyday meal: dal, one vegetable, rice and rotis, or whatever you eat most days. It shows timing, hygiene and how much oil and salt they use. Pay for the trial, whatever you decide.",
      },
      {
        question: "How long does a cook need for two meals?",
        answer:
          "It depends on the number of people and dishes, and on who cuts and washes up. Time yourself once, add the washing up, and ask the cook if it matches their experience.",
      },
      {
        question: "Should the same person cook and clean?",
        answer:
          "It can work in a small home if there is enough time for both. Agree the cooking first, because it has a fixed hour, and then see how much cleaning fits into the time that is left.",
      },
      {
        question: "What should I do if I do not like the food after a week?",
        answer:
          "Say exactly what to change, such as less oil or softer rotis, and cook one dish together. If two honest talks do not help, give the notice you agreed and look again.",
      },
    ],
    seo: {
      title: "How to Hire a Cook for Your Home: Questions, Trial | MeeHelp",
      description:
        "How to hire a home cook: what to write down first, questions to ask on the phone, how a paid trial meal works, and what changes the salary.",
    },
    publishStatus: "review",
    updatedAt: "2027-01-02",
  },
  {
    slug: "how-to-hire-a-nanny",
    service: "babysitter-nanny",
    name: "How to hire a nanny",
    linkText: "Read how to choose a nanny: questions to ask, trial days and what to agree",
    jump: "Babysitter or nanny?",
    appTitle: "Find a nanny near you in the MeeHelp app",
    headline: "How to hire a nanny for your child",
    intro: [
      "Start four to six weeks before you need one. Speak to several people, meet two or three with your child in the room, and stay at home for the first days that they work for you.",
      "No document can tell you how a person is with your child. References, your own eyes and a slow start can.",
    ],
    comparison: {
      title: "A babysitter or a nanny?",
      caption: "A babysitter and a nanny compared",
      columns: ["", "Babysitter", "Nanny"],
      rows: [
        ["When", "Some hours on certain days", "The same hours on most days, or living in"],
        ["Suits", "An evening out, or a few hours between school and work", "Parents who are both at work"],
        ["Your child's routine", "You plan it for that day", "The nanny learns it and keeps to it"],
        ["How you pay", "For the time you agree", "One monthly salary"],
        ["Time to choose", "Meet at least once before the day", "Several meetings and some days together at home"],
      ],
      note: "Ask for baby care, not housework, when you search. Someone who also has to cook and clean cannot watch a small child the whole time.",
    },
    sections: [
      {
        id: "day",
        title: "1. Write down your child's day",
        paragraphs: ["It becomes your list for the phone call, and later the page on the fridge."],
        bullets: [
          "Your child's age, and how many children there are",
          "Waking, meals, naps, play and bath times",
          "Food, milk and how you want it prepared",
          "Allergies, and what the doctor has told you",
          "School or play area: who takes your child there",
          "What you never allow, such as screens or visitors",
        ],
      },
      {
        id: "questions",
        title: "2. Questions to ask a nanny",
        paragraphs: ["Ask for stories, not yes or no. A person who has done this work answers with details."],
        bullets: [
          "How old were the children you looked after, and for how long?",
          "What did a normal day with the last child look like?",
          "What do you do when a child cries and will not stop?",
          "What did you do the last time a child fell or had a fever?",
          "What do you do with your phone while you work?",
          "Why did your last job end, and may I call that family?",
          "Who looks after your own children while you are here?",
        ],
      },
      {
        id: "meet",
        title: "3. Meet them together with your child",
        paragraphs: [
          "Watch the first ten minutes without helping. Do they wash their hands, sit down at your child's height and wait until your child comes closer?",
          "Call at least one family they worked for. Ask whether they would hire the person again, and listen to how quickly the answer comes.",
          "See the original ID and write down the address and a family contact. Arrange police verification once you have decided.",
        ],
      },
      {
        id: "trial",
        title: "4. Start slowly, and pay for the trial",
        paragraphs: ["Three to five paid days at home tell you more than any reference. Change one thing each day."],
        bullets: [
          "Day one: you do everything, the nanny watches",
          "Day two: the nanny does it, you watch",
          "Day three: you work in another room",
          "After that: go out for an hour, then for half a day",
        ],
      },
      {
        id: "agree",
        title: "5. Agree these points in writing",
        paragraphs: ["They prevent most of the problems that end a good arrangement."],
        bullets: [
          "Working hours, breaks and the weekly day off",
          "The monthly salary and the date you pay it",
          "What the nanny does for your child, and which housework is not part of it",
          "Who may pick up your child, and who may visit",
          "Photos of your child: whether they may be taken or shared",
          "Whom to call first in an emergency, and the nearest hospital",
          "How many days' notice each of you gives",
        ],
      },
      {
        id: "warning",
        title: "When to say no",
        paragraphs: ["Trust your feeling, and say no if you see any of these."],
        bullets: [
          "They will not give a family you can call",
          "The ID is missing, or the photo does not match",
          "They are rough, impatient or often on the phone in the trial",
          "Your child is still afraid after several calm days",
          "They ask for money before they have worked",
        ],
      },
    ],
    factIds: ["m.hours", "m.prefs.other", "m.distance", "m.profile", "m.contact", "m.trial"],
    faqs: [
      {
        question: "How do I find a good nanny near me?",
        answer:
          "Ask parents in your building and at your child's school first. Then look in an app such as MeeHelp for people who do baby care near your address. Speak to several, meet two or three with your child, and call the families they worked for.",
      },
      {
        question: "What should I ask a nanny in an interview?",
        answer:
          "Ask how old the children were, what a normal day looked like, what they do when a child cries or falls, and why the last job ended. Ask for a family you can call.",
      },
      {
        question: "How long should a nanny trial be?",
        answer:
          "Three to five days while you are at home. Pay for each day. A baby or a shy child may need longer before you leave them alone with someone new.",
      },
      {
        question: "Should a nanny also do housework?",
        answer:
          "Only work that belongs to the child, such as washing baby clothes and bottles, if you agree it. Cooking and cleaning for the family take attention away from your child, so look for separate help.",
      },
      {
        question: "Is a camera at home allowed while the nanny works?",
        answer:
          "Tell the nanny before they start, show where it is, and never put one where they change or sleep. Ask a lawyer if you are unsure about the rules that apply to you.",
      },
      {
        question: "How early should I start looking for a nanny?",
        answer:
          "Four to six weeks before you go back to work is sensible. You need time for meetings, calls to other families and some days together at home.",
      },
    ],
    seo: {
      title: "How to Hire a Nanny: Questions and Trial Days | MeeHelp",
      description:
        "How to choose a nanny for your child: questions to ask in the interview, meeting with your child, paid trial days, what to agree and when to say no.",
    },
    publishStatus: "review",
    updatedAt: "2027-01-02",
  },
  {
    slug: "maid-for-a-day-or-a-month",
    service: "maid",
    name: "Maid for a day or a month",
    linkText: "Need help once or every day? Compare a maid for a day with your own regular maid",
    jump: "See both side by side",
    appTitle: "Find your own regular maid in the MeeHelp app",
    headline: "A maid for a day or your own regular maid: which suits you?",
    intro: [
      "Choose your own maid if the same work comes back every day, such as dishes and mopping. Choose help for a day if you need someone once: after guests, before you move in, or when your maid is away.",
      "Many homes use both. They have one regular person, and someone else for the days when that person cannot come.",
    ],
    comparison: {
      title: "Both side by side",
      caption: "Help for a day and a regular maid compared",
      columns: ["", "Help for a day", "Your own regular maid"],
      rows: [
        ["Who comes", "Whoever is free, often a new person", "The same person every day"],
        ["How you pay", "For each visit", "One monthly salary"],
        ["Who decides the work", "A list for that visit", "You and the helper, for every day"],
        ["Knows your home", "You explain it each time", "After the first week"],
        ["If someone is ill", "Another person may be free", "You need a second plan"],
        ["Effort at the start", "Very little", "Calls, a meeting and a trial day"],
      ],
      note: "A simple test: count how often you needed help in the last 30 days. Under eight times, help for a day may be enough. On most days, a regular maid is usually the calmer choice.",
    },
    sections: [
      {
        id: "sum",
        title: "Do the sum for your own home",
        paragraphs: ["Prices change by city, hour and offer, so use the figures you see today."],
        bullets: [
          "Write down the price of one visit, without a first-time offer",
          "Multiply it by the visits you need in a month",
          "Ask two or three maids near you what salary they want for the same work",
          "Add your own time: explaining the work each time, or finding and training one person",
        ],
      },
      {
        id: "regular",
        title: "When your own maid is the better choice",
        paragraphs: ["A regular person learns your home, and you learn to trust each other."],
        bullets: [
          "Dishes, sweeping and mopping on most days",
          "Someone at home who needs a familiar face, such as an older parent",
          "Work at the same time each morning, before you leave",
          "Food or cleaning rules that take time to explain",
        ],
      },
      {
        id: "one-day",
        title: "When help for a day is the better choice",
        paragraphs: ["Nobody has to be hired for work that comes up now and then."],
        bullets: [
          "Your maid is on leave, or you are between two maids",
          "A deep clean before you move in or out",
          "A pile of dishes after guests",
          "A home you use only some weeks of the year",
        ],
      },
      {
        id: "both",
        title: "How to use both without trouble",
        paragraphs: [
          "Tell your regular maid that someone else may come while they are on leave, and that their place is safe. Pay for the leave you agreed.",
          "Keep a short list of your home's work on the fridge. It helps a new person on a busy day, and your own maid in the first week.",
        ],
      },
    ],
    factIds: ["m.hours", "m.prefs.maid", "m.distance", "m.profile", "m.contact"],
    faqs: [
      {
        question: "Is a maid for a day cheaper than a monthly maid?",
        answer:
          "It depends on how often you need help. For a few visits a month it can be. For work on most days, compare the price of all visits, without first-time offers, with the salary that maids near you ask for.",
      },
      {
        question: "What can I do when my maid is on leave?",
        answer:
          "Ask your maid first, because they may know someone who can fill in. Ask the security staff in your building too. Use an app or an agency for single days, and keep the numbers of one or two people you liked earlier.",
      },
      {
        question: "Can I have the same person every time I need help for a day?",
        answer:
          "Ask before you pay, because many apps send whoever is free. If the same person matters to you, hire your own regular maid.",
      },
      {
        question: "How do I get a regular maid near me?",
        answer:
          "In the MeeHelp app, choose maid and the hours a day, and add your address. You see helpers with their distance in km, use a contact plan to call the ones you like, and agree the work and the salary yourself.",
      },
      {
        question: "Which is safer, a maid for a day or a regular maid?",
        answer:
          "Neither is safe by itself. See the original ID, stay at home for the first visits and put valuables away. With a regular maid you can also speak to earlier families and arrange police verification.",
      },
    ],
    seo: {
      title: "Maid for a Day or a Month: Which Suits You? | MeeHelp",
      description:
        "A maid for a day or a regular maid? Compare who comes, how you pay and when each one suits you, with a simple sum for your own home.",
    },
    publishStatus: "review",
    updatedAt: "2027-01-02",
  },
];

export const hiringPagePath = (slug: HiringPage["slug"]) => `/${slug}/`;
