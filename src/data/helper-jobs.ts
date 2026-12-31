/**
 * HELPER RECRUITMENT PAGES — /jobs/ (English), /hi/jobs/ (Hindi), /mr/jobs/ (Marathi).
 * For people looking for domestic work. The one action is getting the MeeHelp
 * Partner app; nothing here sells the customer app.
 *
 * Rules (enforced by tests/unit/helper-jobs.test.ts and `npm run seo`):
 *   - publishStatus stays "review" until the business publishes the pages.
 *   - Every rupee amount and percentage lives in `helperFigures` as a number and
 *     reaches the copy through a {token}. No other rupee figure may appear.
 *   - The monthly example, its sum, the charges taken from it and the "it depends"
 *     conditions stay in ONE block. The range appears nowhere else on the page,
 *     and never in a title, description or heading outside that block.
 *   - The example is never called usual, typical, average, fixed or guaranteed.
 *   - No amounts in the hero, title or description. The hero says that charges
 *     apply and links to the list (#charges). Every charge, with its amount, is
 *     visible there without opening anything; longer explanations may be folded.
 *   - Never say that helpers choose their own hours. They mark the days and
 *     shifts they can work, and must be on time for an order they have.
 *   - No amounts for fines: the app and the server disagree today.
 *   - Short sentences and large icons first, details in labelled sections.
 *   - No vacancies, employers, joining dates or JobPosting markup.
 *   - Each language is written for its readers. They are not word-for-word
 *     translations, so change all three when a fact changes.
 *
 * Every mechanic is backed by the hp.* and biz.helper-* items in src/data/evidence.ts.
 */
import type { PublishStatus } from "@/lib/content/types";

export type HelperLang = "en" | "hi" | "mr";

/** Amounts shown in the MeeHelp Partner app, checked on `checkedOn`. Update them together. */
export const helperFigures = {
  checkedOn: "2026-12-31",
  ordersPerDay: 2,
  daysPerMonth: 26,
  /** Pay for one order and what the app takes from the wallet for it (commission + GST). */
  twoHour: { pay: 472, charge: 74.3 },
  threeHour: { pay: 569, charge: 89.6 },
  /** The rounded gross monthly range the example supports. */
  monthlyRange: { min: 25000, max: 30000 },
  commissionPercent: 15,
  gstOnCommissionPercent: 5,
  registration: 99,
  registrationBoth: 198,
  jacket: 1000,
  noTopUpExtraPerOrder: 100,
  topUps: [500, 800, 1000],
} as const;

/** Evidence behind each section, the same in every language (src/data/evidence.ts). */
export const helperEvidence = {
  hero: ["hp.play-listing", "hp.distance", "hp.availability", "biz.helper-charges"],
  earnings: ["biz.helper-example", "hp.order-rates", "hp.commission", "hp.no-topup"],
  work: ["hp.work-types", "hp.no-elder-category"],
  ways: ["hp.work-types"],
  start: ["hp.signup", "hp.languages", "hp.registration", "biz.helper-training"],
  charges: ["biz.helper-charges", "hp.registration", "hp.jacket", "hp.commission", "hp.no-topup", "hp.fines", "hp.fixed-plans"],
  faqs: ["hp.distance", "hp.availability", "hp.signup", "hp.play-listing"],
} as const;

export type HelperIcon =
  | "maid" | "cook" | "nanny" | "patient"
  | "pin" | "calendar" | "rupee"
  | "download" | "language" | "mobile" | "card" | "bag" | "read";

export interface HelperCard {
  title: string;
  text: string;
  note?: string;
}

export interface HelperCharge {
  name: string;
  amount: string;
  /** A few words next to the amount. */
  brief: string;
  text: string;
}

export interface HelperJobsPage {
  lang: HelperLang;
  path: string;
  /** <html lang> */
  htmlLang: string;
  /** Open Graph locale */
  ogLocale: "en_IN" | "hi_IN" | "mr_IN";
  /** The language's own name, for the language switch. */
  languageName: string;
  /** Google Play page language. */
  playLanguage: string;
  publishStatus: PublishStatus;
  updatedAt: string;
  seo: { title: string; description: string };
  /** Text of links to this page from the customer site (proposed navigation). */
  linkText: string;
  breadcrumb: string;
  ui: {
    skip: string;
    helperLabel: string;
    languageLabel: string;
    otherLanguages: string;
    familyPrompt: string;
    familyLink: string;
    downloadSmall: string;
    download: string;
    privacy: string;
  };
  hero: {
    headline: string;
    /** Three short points with large icons. The last one links to the example. */
    points: { icon: HelperIcon; text: string }[];
    exampleLink: string;
    requirement: string;
    chargesNote: string;
    chargesLink: string;
    imageAlt: string;
  };
  earnings: {
    title: string;
    label: string;
    amount: string;
    condition: string;
    columns: [string, string, string];
    rowPay: string;
    rowMonth: string;
    rowCharges: string;
    rowLeft: string;
    /** Conditions that must stay with the figure, always visible. */
    notes: string[];
    moreTitle: string;
    more: string[];
  };
  /** `tiles` are always visible; `items` explain each job inside an expandable section. */
  work: { title: string; tiles: { icon: HelperIcon; label: string }[]; moreTitle: string; items: HelperCard[]; imageAlt: string };
  start: { title: string; steps: { icon: HelperIcon; title: string; text: string }[]; moreTitle: string; after: string };
  /** Name, amount and `brief` are always visible; `text` is the full explanation inside an expandable section. */
  charges: { title: string; intro: string; items: HelperCharge[]; after: string; moreTitle: string; checked: string };
  /** Expandable questions: ways of working first, then the questions, then the two apps. */
  ways: { title: string; items: HelperCard[]; note: string };
  faqs: { title: string; items: { question: string; answer: string }[] };
  apps: { title: string; helper: { title: string; text: string }; family: { title: string; text: string; link: string } };
  closing: { title: string; text: string };
}

const en: HelperJobsPage = {
  lang: "en",
  path: "/jobs/",
  htmlLang: "en-IN",
  ogLocale: "en_IN",
  languageName: "English",
  playLanguage: "en_IN",
  publishStatus: "review",
  updatedAt: "2026-12-31",
  seo: {
    title: "Maid, Cook and Care Work Near You | MeeHelp Partner App",
    description:
      "Find cleaning, cooking, babysitting and care work near your home. Mark the days and shifts you can work in MeeHelp Partner. Registration and work charges apply.",
  },
  linkText: "Find work",
  breadcrumb: "Find work",
  ui: {
    skip: "Skip to main content",
    helperLabel: "For helpers",
    languageLabel: "Choose your language",
    otherLanguages: "Read this page in",
    familyPrompt: "Need help at your home?",
    familyLink: "Go to the page for families",
    downloadSmall: "MeeHelp Partner on Google Play",
    download: "Download the app",
    privacy: "Privacy Policy",
  },
  hero: {
    headline: "Find maid, cook and care work near your home",
    points: [
      { icon: "pin", text: "See work near your area" },
      { icon: "calendar", text: "Mark the days and shifts you can work" },
      { icon: "rupee", text: "Get paid for each order you finish." },
    ],
    exampleLink: "See an example",
    requirement: "You need an Android phone and must be 18 or older.",
    chargesNote: "Registration and work charges apply.",
    chargesLink: "See all charges",
    imageAlt: "Two people cooking in a home kitchen",
  },
  earnings: {
    title: "How much can you earn?",
    label: "Example only",
    amount: "About {min}–{max} a month, before charges",
    condition: "If you finish {perDay} orders a day, 2 to 3 hours each, for {days} days.",
    columns: ["Your orders", "2-hour orders", "3-hour orders"],
    rowPay: "Pay for one order",
    rowMonth: "{perDay} orders × {days} days = {orders} orders",
    rowCharges: "App charges ({commission}% + GST)",
    rowLeft: "Left after app charges",
    notes: [
      "This is not a promise, and it is not what helpers usually earn.",
      "It depends on your area and on the days and shifts you can work. You may not get {perDay} orders every day.",
      "If you don't top up your app wallet that month, {extra} + GST more is taken for each order.",
      "Registration, the work jacket and your travel are not taken out here.",
    ],
    moreTitle: "How we worked this out",
    more: [
      "The app charges are {commission}% commission and {gst}% GST on that commission. They come out of your app wallet.",
      "What you earn depends on how many orders there are in your area, which ones you take and how many days you work.",
      "These rates are from the MeeHelp Partner app, checked on 31 December 2026. They can change.",
    ],
  },
  work: {
    title: "What work can you find?",
    tiles: [
      { icon: "maid", label: "Cleaning and maid work" },
      { icon: "cook", label: "Cooking" },
      { icon: "nanny", label: "Babysitting" },
      { icon: "patient", label: "Elder and patient care" },
    ],
    moreTitle: "What you do in each job",
    items: [
      { title: "Cleaning and maid work", text: "Sweeping, mopping, dusting, dishes, clothes and bathrooms." },
      { title: "Cooking", text: "Breakfast, lunch, dinner and tiffin, the way the family likes it." },
      { title: "Babysitting", text: "Feeding, bathing, playing with and putting a baby or child to sleep." },
      { title: "Elder care", text: "Helping an older person walk, eat, bathe and get through the day.", note: "In the app, choose “Patient Care”." },
      { title: "Patient care", text: "Helping someone who is unwell at home to eat, wash and move. No injections and no nurse's work." },
    ],
    imageAlt: "Two women smiling at a baby in a living room",
  },
  ways: {
    title: "Part-time, full-time or orders: what is the difference?",
    items: [
      { title: "Part-time work", text: "Work in the same home every month. Choose 2, 4, 6, 8, 10 or 12 hours a day. You and the family agree the salary." },
      { title: "Full-time work", text: "Live and work in the family's home (24 hours). Agree the salary, rest time and days off before you start." },
      { title: "Hourly orders", text: "Take one job at a time, from 2 hours. The customer pays you when the work is done." },
    ],
    note: "The app calls part-time and full-time work “fixed work”.",
  },
  start: {
    title: "How to start",
    steps: [
      { icon: "download", title: "Download MeeHelp Partner", text: "Tap the button on this page. It opens Google Play." },
      { icon: "language", title: "Choose your language", text: "Hindi, Marathi, English and other languages." },
      { icon: "mobile", title: "Enter your mobile number", text: "You get a code by SMS. Type it in the app." },
      { icon: "card", title: "Add your Aadhaar card and photo", text: "Take a photo of the front and the back of the card, and one of yourself." },
      { icon: "bag", title: "Choose your work", text: "Pick the work you know. You can choose more than one. Then fill in your hours and your area." },
      { icon: "read", title: "Read the charges, then pay", text: "The app now asks for the registration payment. Read the charges on this page first." },
    ],
    moreTitle: "More about each step",
    after: "After you register, training explains how orders, fixed work and plans work.",
  },
  charges: {
    title: "What you pay",
    intro: "Read this before you pay anything in the app.",
    items: [
      { name: "Registration", amount: "{registration}", brief: "{registrationBoth} if you choose both fixed work and orders.", text: "For fixed work or for orders. If you choose both, it is {registrationBoth}. The app asks for it after you fill in your details." },
      { name: "Work jacket", amount: "{jacket}", brief: "Only for order work, before your first order.", text: "Only for orders. You must buy it before you can accept an order." },
      { name: "Commission on each order", amount: "{commission}% + GST", brief: "About {charge2} on a {pay2} order.", text: "{commission}% of your pay for the order, and {gst}% GST on that commission. On a {pay2} order this is about {charge2}. It is taken from your app wallet." },
      { name: "If you don't top up your wallet", amount: "{extra} + GST an order", brief: "On top of the {commission}%, in a month without a top-up.", text: "Taken with {gst}% GST, on top of the commission, in a month when you have not added {topups} to your wallet. It can also apply after you cancel an order." },
      { name: "Fines", amount: "See the app", brief: "For coming late, cancelling or not taking an order given to you.", text: "The app can fine you, for example if you reach late, cancel an order or do not take an order given to you. Read the rules in the app first." },
      { name: "Plans for fixed work", amount: "Your choice", brief: "The app shows the price first.", text: "You can buy a plan to message families yourself. The app shows the price before you pay." },
    ],
    after: "Paying these charges does not promise you work. Always check the amount on the screen before you pay.",
    moreTitle: "More about each charge",
    checked: "We checked these amounts on 31 December 2026.",
  },
  faqs: {
    title: "Questions helpers ask",
    items: [
      { question: "How can I get maid work near my house?", answer: "Give your area in the MeeHelp Partner app. It shows work around you and about how far each job is. Some orders are far away, so look at the distance before you accept." },
      { question: "Can I work only some days, or only mornings?", answer: "For order work, mark the days you can work and pick your shifts in the app: morning, afternoon or evening. The app uses them when it looks for a helper for an order. Marking a shift does not promise an order. When you have an order, you must reach on time. For part-time work, say how many hours a day you want and agree the timing with the family." },
      { question: "Do I have to pay to join?", answer: "Yes. There is a registration charge, and orders have other charges. They are all listed under “What you pay” on this page." },
      { question: "Which documents do I need?", answer: "Your Aadhaar card, a photo of yourself and your own mobile number. You must be 18 or older." },
      { question: "Who pays my salary?", answer: "For part-time and full-time work, you agree the salary with the family. For an order, the customer pays you when the work is done." },
      { question: "In which cities can I find work?", answer: "MeeHelp works in {cities}. Some areas have more work than others." },
      { question: "Does the app work on an iPhone?", answer: "The MeeHelp Partner app is on Google Play, for Android phones." },
    ],
  },
  apps: {
    title: "MeeHelp or MeeHelp Partner: which app do I need?",
    helper: { title: "I am looking for work", text: "Get MeeHelp Partner. The icon says “Partner”." },
    family: { title: "I need help at my home", text: "Families use a different app, called MeeHelp.", link: "Go to the page for families" },
  },
  closing: { title: "Start with the MeeHelp Partner app", text: "Read the charges, then register when you are ready." },
};

const hi: HelperJobsPage = {
  lang: "hi",
  path: "/hi/jobs/",
  htmlLang: "hi-IN",
  ogLocale: "hi_IN",
  languageName: "हिन्दी",
  playLanguage: "hi",
  publishStatus: "review",
  updatedAt: "2026-12-31",
  seo: {
    title: "घर के पास मेड, कुक और देखभाल का काम | MeeHelp Partner",
    description:
      "घर के पास साफ़-सफ़ाई, खाना बनाने, बच्चे संभालने और देखभाल का काम ढूँढें। MeeHelp Partner में दिन और शिफ़्ट चुनें। रजिस्ट्रेशन और काम के चार्ज लगते हैं।",
  },
  linkText: "काम ढूँढें",
  breadcrumb: "काम ढूँढें",
  ui: {
    skip: "सीधे जानकारी पर जाएँ",
    helperLabel: "काम करने वालों के लिए",
    languageLabel: "अपनी भाषा चुनें",
    otherLanguages: "यह पेज इन भाषाओं में भी पढ़ें:",
    familyPrompt: "अपने घर के लिए मेड चाहिए?",
    familyLink: "परिवारों वाला पेज खोलें",
    downloadSmall: "Google Play पर MeeHelp Partner",
    download: "ऐप डाउनलोड करें",
    privacy: "प्राइवेसी पॉलिसी (अंग्रेज़ी में)",
  },
  hero: {
    headline: "अपने घर के पास मेड, कुक और देखभाल का काम ढूँढें",
    points: [
      { icon: "pin", text: "अपने इलाके के पास का काम देखें" },
      { icon: "calendar", text: "जिन दिनों और शिफ़्ट में काम कर सकें, वे चुनें" },
      { icon: "rupee", text: "हर ऑर्डर पूरा करने पर कमाई।" },
    ],
    exampleLink: "उदाहरण देखें",
    requirement: "Android फ़ोन चाहिए। उम्र 18 साल या उससे ज़्यादा हो।",
    chargesNote: "रजिस्ट्रेशन और काम के चार्ज लगते हैं।",
    chargesLink: "सारे चार्ज देखें",
    imageAlt: "घर की रसोई में खाना बनाते दो लोग",
  },
  earnings: {
    title: "कितनी कमाई हो सकती है?",
    label: "सिर्फ़ उदाहरण",
    amount: "महीने के लगभग {min}–{max}, चार्ज कटने से पहले",
    condition: "अगर आप {days} दिन, रोज़ {perDay} ऑर्डर पूरे करें और हर ऑर्डर 2 से 3 घंटे का हो।",
    columns: ["आपके ऑर्डर", "2 घंटे वाले", "3 घंटे वाले"],
    rowPay: "एक ऑर्डर का पैसा",
    rowMonth: "{perDay} ऑर्डर × {days} दिन = {orders} ऑर्डर",
    rowCharges: "ऐप के चार्ज ({commission}% + GST)",
    rowLeft: "चार्ज कटने के बाद",
    notes: [
      "यह कोई वादा नहीं है। आम तौर पर इतनी कमाई होती है, ऐसा भी नहीं है।",
      "कमाई आपके इलाके, काम के दिनों और शिफ़्ट पर निर्भर है। हो सकता है रोज़ {perDay} ऑर्डर न मिलें।",
      "किसी महीने ऐप के वॉलेट में पैसे नहीं डाले, तो हर ऑर्डर पर {extra} + GST और कटते हैं।",
      "रजिस्ट्रेशन, जैकेट और आने-जाने का खर्च इसमें से नहीं घटाया है।",
    ],
    moreTitle: "यह हिसाब कैसे लगाया?",
    more: [
      "ऐप के चार्ज में {commission}% कमीशन और उस कमीशन पर {gst}% GST है। यह आपके ऐप वॉलेट से कटता है।",
      "कमाई इस पर है कि आपके इलाके में कितने ऑर्डर हैं, आप कौन-से ऑर्डर लेते हैं और कितने दिन काम करते हैं।",
      "ये रेट MeeHelp Partner ऐप के हैं, जो 31 दिसंबर 2026 को देखे गए। ये बदल सकते हैं।",
    ],
  },
  work: {
    title: "कौन-सा काम मिल सकता है?",
    tiles: [
      { icon: "maid", label: "साफ़-सफ़ाई, मेड का काम" },
      { icon: "cook", label: "खाना बनाना" },
      { icon: "nanny", label: "बच्चे संभालना" },
      { icon: "patient", label: "बुज़ुर्ग और मरीज़ की देखभाल" },
    ],
    moreTitle: "हर काम में क्या करना होता है?",
    items: [
      { title: "साफ़-सफ़ाई और मेड का काम", text: "झाड़ू, पोछा, बर्तन, कपड़े, डस्टिंग और बाथरूम की सफ़ाई।" },
      { title: "खाना बनाने का काम", text: "नाश्ता, दोपहर और रात का खाना, टिफ़िन। घर वालों की पसंद के हिसाब से।" },
      { title: "बच्चे संभालने का काम", text: "बच्चे को खिलाना, नहलाना, उसके साथ खेलना और सुलाना।" },
      { title: "बुज़ुर्गों की देखभाल", text: "चलने, खाने, नहाने और रोज़ के कामों में मदद।", note: "ऐप में “रोगी की देखभाल” चुनें।" },
      { title: "मरीज़ की देखभाल", text: "घर पर बीमार व्यक्ति की खाने, नहाने और उठने-बैठने में मदद। इंजेक्शन लगाना या नर्स का काम नहीं।" },
    ],
    imageAlt: "घर में एक छोटे बच्चे के साथ मुस्कुराती दो महिलाएँ",
  },
  ways: {
    title: "पार्ट टाइम, फुल टाइम और ऑर्डर वाले काम में क्या फ़र्क है?",
    items: [
      { title: "पार्ट टाइम काम", text: "हर महीने एक ही घर में काम। रोज़ के 2, 4, 6, 8, 10 या 12 घंटे चुनें। सैलरी आप और परिवार मिलकर तय करते हैं।" },
      { title: "फुल टाइम काम", text: "ग्राहक के घर पर रहकर काम (24 घंटे)। शुरू करने से पहले सैलरी, आराम का समय और छुट्टी तय कर लें।" },
      { title: "घंटे के हिसाब से ऑर्डर", text: "एक बार में एक काम, 2 घंटे से शुरू। काम पूरा होने पर ग्राहक आपको पैसे देता है।" },
    ],
    note: "ऐप में पार्ट टाइम और फुल टाइम को “निश्चित काम” और घंटे वाले काम को “ऑर्डर वाला काम” लिखा है।",
  },
  start: {
    title: "काम कैसे शुरू करें?",
    steps: [
      { icon: "download", title: "MeeHelp Partner ऐप डाउनलोड करें", text: "इस पेज का बटन दबाएँ। Google Play खुल जाएगा।" },
      { icon: "language", title: "अपनी भाषा चुनें", text: "हिन्दी, मराठी, English और दूसरी भाषाएँ हैं।" },
      { icon: "mobile", title: "मोबाइल नंबर डालें", text: "SMS से एक कोड आएगा। उसे ऐप में लिखें।" },
      { icon: "card", title: "आधार कार्ड और अपनी फ़ोटो दें", text: "कार्ड के आगे और पीछे की फ़ोटो लें, और एक फ़ोटो अपनी।" },
      { icon: "bag", title: "अपना काम चुनें", text: "जो काम आपको आता है, वही चुनें। एक से ज़्यादा भी चुन सकते हैं। फिर घंटे और अपना इलाका भरें।" },
      { icon: "read", title: "चार्ज पढ़ें, फिर पैसे दें", text: "अब ऐप रजिस्ट्रेशन के पैसे माँगता है। पहले इस पेज पर लिखे चार्ज पढ़ लें।" },
    ],
    moreTitle: "हर कदम के बारे में और पढ़ें",
    after: "रजिस्ट्रेशन के बाद ट्रेनिंग में ऑर्डर, निश्चित काम और प्लान के बारे में समझाया जाता है।",
  },
  charges: {
    title: "आपको कितने पैसे देने होंगे?",
    intro: "ऐप में पैसे देने से पहले यह ज़रूर पढ़ें।",
    items: [
      { name: "रजिस्ट्रेशन", amount: "{registration}", brief: "निश्चित काम और ऑर्डर, दोनों चुनें तो {registrationBoth}।", text: "निश्चित काम के लिए या ऑर्डर वाले काम के लिए। दोनों चुनें तो {registrationBoth}। फ़ॉर्म भरने के बाद ऐप यह पैसा माँगता है।" },
      { name: "काम की जैकेट", amount: "{jacket}", brief: "सिर्फ़ ऑर्डर वाले काम के लिए, पहला ऑर्डर लेने से पहले।", text: "सिर्फ़ ऑर्डर वाले काम के लिए। ऑर्डर लेने से पहले जैकेट ख़रीदनी होती है।" },
      { name: "हर ऑर्डर पर कमीशन", amount: "{commission}% + GST", brief: "{pay2} के ऑर्डर पर लगभग {charge2}।", text: "ऑर्डर के पैसे का {commission}%, और उस कमीशन पर {gst}% GST। {pay2} के ऑर्डर पर लगभग {charge2}। यह आपके ऐप वॉलेट से कटता है।" },
      { name: "वॉलेट में पैसे न डालने पर", amount: "हर ऑर्डर पर {extra} + GST", brief: "{commission}% के अलावा, जिस महीने पैसे नहीं डाले।", text: "जिस महीने आपने वॉलेट में {topups} नहीं डाले, उस महीने कमीशन के अलावा यह भी कटता है, {gst}% GST के साथ। ऑर्डर रद्द करने के बाद भी यह लग सकता है।" },
      { name: "जुर्माना", amount: "ऐप में देखें", brief: "देर से पहुँचने, ऑर्डर रद्द करने या दिया गया ऑर्डर न लेने पर।", text: "देर से पहुँचने, ऑर्डर रद्द करने या आपको दिया गया ऑर्डर न लेने पर ऐप जुर्माना लगा सकता है। पहले ऐप में नियम पढ़ लें।" },
      { name: "निश्चित काम के प्लान", amount: "आपकी मर्ज़ी", brief: "कीमत पहले ऐप में दिखती है।", text: "परिवार को खुद मैसेज करने के लिए प्लान ले सकते हैं। पैसे देने से पहले ऐप में कीमत दिखती है।" },
    ],
    after: "ये पैसे देने से काम मिलने का वादा नहीं होता। पैसे देने से पहले स्क्रीन पर लिखी रकम ज़रूर देखें।",
    moreTitle: "हर चार्ज के बारे में और पढ़ें",
    checked: "हमने ये रकम 31 दिसंबर 2026 को देखी है।",
  },
  faqs: {
    title: "अक्सर पूछे जाने वाले सवाल",
    items: [
      { question: "घर के पास काम कैसे मिलेगा?", answer: "MeeHelp Partner ऐप में अपना इलाका भरें। ऐप आपके आस-पास का काम दिखाता है और यह भी कि वह लगभग कितनी दूर है। कुछ ऑर्डर दूर के होते हैं, इसलिए लेने से पहले दूरी देख लें।" },
      { question: "घरेलू काम के लिए किस मोबाइल नंबर पर बात करें?", answer: "किसी नंबर पर फ़ोन नहीं करना है। काम MeeHelp Partner ऐप में दिखता है। ऐप डाउनलोड करें और अपने मोबाइल नंबर से रजिस्टर करें।" },
      { question: "क्या सिर्फ़ सुबह या शाम को काम कर सकते हैं?", answer: "ऑर्डर वाले काम के लिए ऐप में वे दिन और शिफ़्ट चुनें जब आप काम कर सकें: सुबह, दोपहर या शाम। ऑर्डर देते समय ऐप इन्हें देखता है। शिफ़्ट चुनने से ऑर्डर मिलने का वादा नहीं होता। ऑर्डर मिल गया, तो समय पर पहुँचना होता है। पार्ट टाइम काम में बताएँ कि रोज़ कितने घंटे काम करना है, और समय परिवार के साथ तय करें।" },
      { question: "इसमें सैलरी कितनी है?", answer: "पार्ट टाइम और फुल टाइम काम में सैलरी आप और परिवार तय करते हैं। ऑर्डर वाले काम में हर ऑर्डर का पैसा ऐप में लिखा होता है।" },
      { question: "क्या जुड़ने के पैसे लगते हैं?", answer: "हाँ। रजिस्ट्रेशन का चार्ज है और ऑर्डर वाले काम में और भी चार्ज हैं। सब इसी पेज पर “आपको कितने पैसे देने होंगे?” में लिखे हैं।" },
      { question: "कौन-से कागज़ चाहिए?", answer: "आधार कार्ड, अपनी एक फ़ोटो और अपना मोबाइल नंबर। उम्र 18 साल या उससे ज़्यादा होनी चाहिए।" },
      { question: "किन शहरों में काम मिलता है?", answer: "MeeHelp इन शहरों में चलता है: {cities}। कहीं काम ज़्यादा है, कहीं कम।" },
    ],
  },
  apps: {
    title: "MeeHelp या MeeHelp Partner: आपको कौन-सा ऐप चाहिए?",
    helper: { title: "मुझे काम चाहिए", text: "MeeHelp Partner ऐप लें। उसके निशान पर “Partner” लिखा है।" },
    family: { title: "मुझे अपने घर के लिए मेड चाहिए", text: "परिवारों का ऐप अलग है। उसका नाम MeeHelp है।", link: "परिवारों वाला पेज खोलें" },
  },
  closing: { title: "MeeHelp Partner ऐप से शुरू करें", text: "पहले चार्ज पढ़ें, फिर जब मन हो तब रजिस्टर करें।" },
};

const mr: HelperJobsPage = {
  lang: "mr",
  path: "/mr/jobs/",
  htmlLang: "mr-IN",
  ogLocale: "mr_IN",
  languageName: "मराठी",
  playLanguage: "mr",
  publishStatus: "review",
  updatedAt: "2026-12-31",
  seo: {
    title: "घराजवळ घरकाम, स्वयंपाक, देखभालीचे काम | MeeHelp Partner",
    description:
      "घराजवळ साफसफाई, स्वयंपाक, मुले सांभाळणे आणि देखभालीचे काम शोधा. ॲपमध्ये कामाचे दिवस आणि शिफ्ट निवडा. MeeHelp Partner मध्ये नोंदणी आणि कामाचे शुल्क लागते.",
  },
  linkText: "काम शोधा",
  breadcrumb: "काम शोधा",
  ui: {
    skip: "थेट माहितीकडे जा",
    helperLabel: "काम करणाऱ्यांसाठी",
    languageLabel: "तुमची भाषा निवडा",
    otherLanguages: "हे पान या भाषांतही वाचा:",
    familyPrompt: "तुमच्या घरी मदत हवी आहे?",
    familyLink: "कुटुंबांसाठीचे पान उघडा",
    downloadSmall: "Google Play वर MeeHelp Partner",
    download: "ॲप डाउनलोड करा",
    privacy: "गोपनीयता धोरण (इंग्रजीत)",
  },
  hero: {
    headline: "घराजवळ घरकाम, स्वयंपाक आणि देखभालीचे काम शोधा",
    points: [
      { icon: "pin", text: "तुमच्या भागाजवळचे काम पहा" },
      { icon: "calendar", text: "ज्या दिवशी आणि शिफ्टमध्ये काम करू शकता, ते निवडा" },
      { icon: "rupee", text: "प्रत्येक ऑर्डर पूर्ण केल्यावर कमाई." },
    ],
    exampleLink: "उदाहरण पहा",
    requirement: "Android फोन हवा. वय 18 वर्षे किंवा जास्त हवे.",
    chargesNote: "नोंदणी आणि कामाचे शुल्क लागते.",
    chargesLink: "सर्व शुल्क पहा",
    imageAlt: "घरच्या स्वयंपाकघरात जेवण बनवणारी दोन माणसे",
  },
  earnings: {
    title: "किती कमाई होऊ शकते?",
    label: "फक्त उदाहरण",
    amount: "महिन्याला सुमारे {min}–{max}, शुल्क कापण्यापूर्वी",
    condition: "तुम्ही {days} दिवस, रोज {perDay} ऑर्डर पूर्ण केल्या आणि प्रत्येक ऑर्डर 2 ते 3 तासांची असेल तर.",
    columns: ["तुमच्या ऑर्डर", "2 तासांच्या", "3 तासांच्या"],
    rowPay: "एका ऑर्डरचे पैसे",
    rowMonth: "{perDay} ऑर्डर × {days} दिवस = {orders} ऑर्डर",
    rowCharges: "ॲपचे शुल्क ({commission}% + GST)",
    rowLeft: "शुल्क कापल्यानंतर",
    notes: [
      "हे वचन नाही, आणि साधारणपणे एवढी कमाई होते असेही नाही.",
      "कमाई तुमच्या भागावर, कामाच्या दिवसांवर आणि शिफ्टवर अवलंबून असते. रोज {perDay} ऑर्डर मिळतीलच असे नाही.",
      "एखाद्या महिन्यात ॲपच्या वॉलेटमध्ये पैसे भरले नाहीत, तर प्रत्येक ऑर्डरवर आणखी {extra} + GST कापले जातात.",
      "नोंदणी, जॅकेट आणि प्रवासाचा खर्च यातून वजा केलेला नाही.",
    ],
    moreTitle: "हा हिशोब कसा केला?",
    more: [
      "ॲपच्या शुल्कात {commission}% कमिशन आणि त्या कमिशनवर {gst}% GST आहे. हे तुमच्या ॲप वॉलेटमधून कापले जाते.",
      "तुमच्या भागात किती ऑर्डर आहेत, तुम्ही कोणत्या घेता आणि किती दिवस काम करता, यावर कमाई ठरते.",
      "हे दर MeeHelp Partner ॲपमधले आहेत. ते 31 डिसेंबर 2026 रोजी पाहिले. ते बदलू शकतात.",
    ],
  },
  work: {
    title: "कोणते काम मिळू शकते?",
    tiles: [
      { icon: "maid", label: "घरकाम आणि साफसफाई" },
      { icon: "cook", label: "स्वयंपाक" },
      { icon: "nanny", label: "मुले सांभाळणे" },
      { icon: "patient", label: "ज्येष्ठ आणि रुग्णांची देखभाल" },
    ],
    moreTitle: "प्रत्येक कामात काय करायचे असते?",
    items: [
      { title: "घरकाम आणि साफसफाई", text: "केर काढणे, लादी पुसणे, धुणी-भांडी, धूळ पुसणे आणि बाथरूम साफ करणे." },
      { title: "स्वयंपाकाचे काम", text: "नाश्ता, दुपारचे आणि रात्रीचे जेवण, डबा. घरच्यांच्या आवडीप्रमाणे." },
      { title: "मुले सांभाळण्याचे काम", text: "बाळाला भरवणे, आंघोळ घालणे, खेळवणे आणि झोपवणे." },
      { title: "ज्येष्ठांची देखभाल", text: "चालणे, जेवण, आंघोळ आणि रोजच्या कामांत मदत.", note: "ॲपमध्ये “रुग्णांची काळजी” निवडा." },
      { title: "रुग्णाची देखभाल", text: "घरी आजारी असलेल्या व्यक्तीला जेवण, आंघोळ आणि उठण्या-बसण्यात मदत. इंजेक्शन देणे किंवा नर्सचे काम नाही." },
    ],
    imageAlt: "घरात बाळाकडे पाहून हसणाऱ्या दोन महिला",
  },
  ways: {
    title: "पार्ट टाइम, फुल टाइम आणि ऑर्डरच्या कामात काय फरक आहे?",
    items: [
      { title: "पार्ट टाइम काम", text: "दर महिन्याला त्याच घरी काम. रोजचे 2, 4, 6, 8, 10 किंवा 12 तास निवडा. पगार तुम्ही आणि कुटुंब मिळून ठरवता." },
      { title: "फुल टाइम काम", text: "ग्राहकाच्या घरी राहून काम (24 तास). सुरू करण्यापूर्वी पगार, विश्रांतीची वेळ आणि सुट्टी ठरवून घ्या." },
      { title: "तासांप्रमाणे ऑर्डर", text: "एका वेळी एक काम, 2 तासांपासून पुढे. काम झाल्यावर ग्राहक तुम्हाला पैसे देतो." },
    ],
    note: "ॲपमध्ये पार्ट टाइम आणि फुल टाइमला “निश्चित काम” आणि तासांच्या कामाला “ऑर्डरचे काम” म्हटले आहे.",
  },
  start: {
    title: "काम कसे सुरू करायचे?",
    steps: [
      { icon: "download", title: "MeeHelp Partner ॲप डाउनलोड करा", text: "या पानावरचे बटण दाबा. Google Play उघडेल." },
      { icon: "language", title: "भाषा निवडा", text: "मराठी, हिंदी, English आणि इतर भाषा आहेत." },
      { icon: "mobile", title: "मोबाइल नंबर टाका", text: "SMS ने एक कोड येईल. तो ॲपमध्ये लिहा." },
      { icon: "card", title: "आधार कार्ड आणि तुमचा फोटो द्या", text: "कार्डच्या पुढच्या आणि मागच्या बाजूचा फोटो काढा, आणि एक तुमचा." },
      { icon: "bag", title: "तुमचे काम निवडा", text: "तुम्हाला येणारे काम निवडा. एकापेक्षा जास्तही निवडता येतात. मग तास आणि तुमचा भाग भरा." },
      { icon: "read", title: "शुल्क वाचा, मग पैसे भरा", text: "आता ॲप नोंदणीचे पैसे मागते. आधी या पानावरचे शुल्क वाचा." },
    ],
    moreTitle: "प्रत्येक पायरीबद्दल आणखी वाचा",
    after: "नोंदणीनंतर प्रशिक्षणात ऑर्डर, निश्चित काम आणि प्लॅनबद्दल समजावून सांगतात.",
  },
  charges: {
    title: "तुम्हाला किती पैसे भरावे लागतात?",
    intro: "ॲपमध्ये पैसे भरण्यापूर्वी हे नक्की वाचा.",
    items: [
      { name: "नोंदणी", amount: "{registration}", brief: "निश्चित काम आणि ऑर्डर, दोन्ही निवडल्यास {registrationBoth}.", text: "निश्चित कामासाठी किंवा ऑर्डरच्या कामासाठी. दोन्ही निवडल्यास {registrationBoth}. माहिती भरल्यानंतर ॲप हे पैसे मागते." },
      { name: "कामाचे जॅकेट", amount: "{jacket}", brief: "फक्त ऑर्डरच्या कामासाठी, पहिली ऑर्डर घेण्यापूर्वी.", text: "फक्त ऑर्डरच्या कामासाठी. ऑर्डर घेण्यापूर्वी जॅकेट विकत घ्यावे लागते." },
      { name: "प्रत्येक ऑर्डरवर कमिशन", amount: "{commission}% + GST", brief: "{pay2} च्या ऑर्डरवर सुमारे {charge2}.", text: "ऑर्डरच्या पैशांचे {commission}%, आणि त्या कमिशनवर {gst}% GST. {pay2} च्या ऑर्डरवर सुमारे {charge2}. हे तुमच्या ॲप वॉलेटमधून कापले जाते." },
      { name: "वॉलेटमध्ये पैसे न भरल्यास", amount: "प्रत्येक ऑर्डरवर {extra} + GST", brief: "{commission}% शिवाय वेगळे, ज्या महिन्यात पैसे भरले नाहीत.", text: "ज्या महिन्यात तुम्ही वॉलेटमध्ये {topups} भरले नाहीत, त्या महिन्यात कमिशनशिवाय हेही कापले जाते, {gst}% GST सह. ऑर्डर रद्द केल्यानंतरही हे लागू शकते." },
      { name: "दंड", amount: "ॲपमध्ये पहा", brief: "उशिरा पोहोचल्यास, ऑर्डर रद्द केल्यास किंवा दिलेली ऑर्डर न घेतल्यास.", text: "उशिरा पोहोचल्यास, ऑर्डर रद्द केल्यास किंवा तुम्हाला दिलेली ऑर्डर न घेतल्यास ॲप दंड लावू शकते. आधी ॲपमधले नियम वाचा." },
      { name: "निश्चित कामाचे प्लॅन", amount: "तुमची इच्छा", brief: "किंमत आधी ॲपमध्ये दिसते.", text: "कुटुंबांना स्वतः मेसेज करण्यासाठी प्लॅन घेता येतो. पैसे भरण्यापूर्वी ॲपमध्ये किंमत दिसते." },
    ],
    after: "हे पैसे भरल्याने काम मिळण्याचे वचन मिळत नाही. पैसे भरण्यापूर्वी स्क्रीनवरची रक्कम नक्की पहा.",
    moreTitle: "प्रत्येक शुल्काबद्दल आणखी वाचा",
    checked: "ही रक्कम आम्ही 31 डिसेंबर 2026 रोजी पाहिली.",
  },
  faqs: {
    title: "नेहमी विचारले जाणारे प्रश्न",
    items: [
      { question: "मला घरकाम कसे मिळेल?", answer: "MeeHelp Partner ॲप डाउनलोड करा, मोबाइल नंबर टाका आणि तुमचे काम आणि भाग भरा. मग ॲपमध्ये काम दिसते." },
      { question: "घराजवळचेच काम मिळेल का?", answer: "ॲप तुमच्या भागाजवळचे काम दाखवते आणि ते साधारण किती लांब आहे हेही सांगते. काही ऑर्डर लांबच्या असतात, म्हणून घेण्यापूर्वी अंतर पहा." },
      { question: "स्वयंपाकाचे काम कसे मिळवायचे?", answer: "माहिती भरताना स्वयंपाकाचे काम निवडा. एका घरी रोजचे काम हवे की एकेक ऑर्डर, तेही निवडा." },
      { question: "फक्त सकाळी किंवा संध्याकाळी काम करता येते का?", answer: "ऑर्डरच्या कामासाठी ॲपमध्ये तुम्ही काम करू शकता ते दिवस आणि शिफ्ट निवडा: सकाळ, दुपार किंवा संध्याकाळ. ऑर्डर देताना ॲप हे पाहते. शिफ्ट निवडली म्हणजे ऑर्डर मिळेलच असे नाही. ऑर्डर मिळाली, की वेळेवर पोहोचावे लागते. पार्ट टाइम कामात रोज किती तास काम करायचे ते सांगा, आणि वेळ कुटुंबासोबत ठरवा." },
      { question: "नोंदणीसाठी पैसे लागतात का?", answer: "हो. नोंदणीचे शुल्क आहे आणि ऑर्डरच्या कामासाठी इतर शुल्कही आहे. सर्व माहिती याच पानावर “तुम्हाला किती पैसे भरावे लागतात?” मध्ये आहे." },
      { question: "कोणती कागदपत्रे लागतात?", answer: "आधार कार्ड, तुमचा एक फोटो आणि तुमचा मोबाइल नंबर. वय 18 वर्षे किंवा जास्त हवे." },
      { question: "कोणत्या शहरांत काम आहे?", answer: "MeeHelp या शहरांत आहे: {cities}. काही भागांत काम जास्त असते, काही भागांत कमी." },
    ],
  },
  apps: {
    title: "MeeHelp की MeeHelp Partner: तुम्हाला कोणते ॲप हवे?",
    helper: { title: "मला काम हवे आहे", text: "MeeHelp Partner ॲप घ्या. त्याच्या चिन्हावर “Partner” लिहिले आहे." },
    family: { title: "मला माझ्या घरी मदत हवी आहे", text: "कुटुंबांचे ॲप वेगळे आहे. त्याचे नाव MeeHelp आहे.", link: "कुटुंबांसाठीचे पान उघडा" },
  },
  closing: { title: "MeeHelp Partner ॲपने सुरुवात करा", text: "आधी शुल्क वाचा, मग तयार असाल तेव्हा नोंदणी करा." },
};

export const helperJobsPages: HelperJobsPage[] = [en, hi, mr];

/** City names per language, in the order of src/data/cities.ts. A test keeps the two lists in step. */
export const helperCityNames: Record<HelperLang, Record<string, string>> = {
  en: { mumbai: "Mumbai", "delhi-ncr": "Delhi NCR", bengaluru: "Bengaluru", pune: "Pune", hyderabad: "Hyderabad", chennai: "Chennai", kolkata: "Kolkata", ahmedabad: "Ahmedabad" },
  hi: { mumbai: "मुंबई", "delhi-ncr": "दिल्ली NCR", bengaluru: "बेंगलुरु", pune: "पुणे", hyderabad: "हैदराबाद", chennai: "चेन्नई", kolkata: "कोलकाता", ahmedabad: "अहमदाबाद" },
  mr: { mumbai: "मुंबई", "delhi-ncr": "दिल्ली NCR", bengaluru: "बेंगळुरू", pune: "पुणे", hyderabad: "हैदराबाद", chennai: "चेन्नई", kolkata: "कोलकाता", ahmedabad: "अहमदाबाद" },
};
