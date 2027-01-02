# Helper recruitment pages (in review, not published)

| Page | Language | Source |
| --- | --- | --- |
| `/jobs/` | English | `src/data/helper-jobs.ts` (`en`) |
| `/hi/jobs/` | Hindi | `src/data/helper-jobs.ts` (`hi`) |
| `/mr/jobs/` | Marathi | `src/data/helper-jobs.ts` (`mr`) |
| `/kn/jobs/` | Kannada | `src/data/helper-jobs.ts` (`kn`) |
| `/hi/jobs/cook/` | Hindi | `src/data/helper-work.ts` (cooking work) |
| `/hi/jobs/care/` | Hindi | `src/data/helper-work.ts` (children and older people) |
| `/mr/jobs/cook/` | Marathi | `src/data/helper-work.ts` (cooking work) |

The last three answer one kind of work each: what to ask the family, how a trial works, how to talk about salary. They show
no amounts at all and link to the charges on that main page. Each is built only when the main page of its language is built. Google shows
mostly restaurant job adverts for these Hindi searches. Add a page like this in another language only when it is
written by, or read by, a native speaker. No city versions.

These pages are for people looking for domestic work. The one action is installing **MeeHelp Partner** from Google Play.
All seven have `publishStatus: "review"`, so production and release-review build none of them and link to none of them.
They exist only in development and preview builds, which are `noindex`.

## Rules

- Amounts live only in `helperFigures`. Update them there, together with `checkedOn` and the date in the copy.
- The monthly example, its sum, the charges and the conditions stay in one block. The range appears nowhere else.
- Never call the example typical, average, assured or guaranteed. Never add it to a title, description or ad line.
- No amount in the hero. The hero says that charges apply and links to the list of charges.
- Every charge, with its amount, is visible without opening anything and comes before the sign-up steps. Only the
  longer explanation of each charge is folded.
- Next to the monthly figure, always visible: the sum, the app charges, the extra charge without a wallet top-up, and
  the "it depends on your area, days and shifts" line. A folded section does not count.
- Never say that helpers choose their own hours. They mark the **days and shifts** they can work, a marked shift does
  not promise an order, and they must be on time for an order they have.
- No amounts for fines or cancelling. The app and the server disagree; see the open points in the approval pack.
- No `JobPosting` markup: there is no single vacancy, employer or closing date.
- Only MeeHelp Partner links in the calls to action. Customer pages must not link to MeeHelp Partner.
- Each language is written for its readers. When a fact changes, change all four.

`npm run seo:preview` and `tests/unit/helper-jobs.test.ts` enforce these. Evidence: `hp.*` and `biz.helper-*` in
[CONTENT-EVIDENCE.md](CONTENT-EVIDENCE.md).

## Page design

Written for people with little practice on the internet and small phones: large icons, short sentences, one button at a
time. The first phone screen holds five things: work near home, days and shifts, pay for each order, the download
button and the charges line. Longer text sits in labelled sections (native `<details>`, no script), so it stays in the
page for readers and search engines. About half of the words are visible before anything is opened.

## Keyword map

These are intent targets. No search volume is claimed.

| Page | Main phrase | Supporting phrases | Where it is used |
| --- | --- | --- | --- |
| `/jobs/` | maid jobs near me | domestic helper jobs; cook jobs near me; babysitter jobs near me; caretaker jobs; part time maid jobs; full time maid jobs; MeeHelp Partner app; how can I get maid work near my house | Title, H1, kinds of work, questions 1 and 2 |
| `/hi/jobs/` | घर के पास काम चाहिए | मेड की नौकरी; खाना बनाने का काम कैसे मिले; घरों की साफ़-सफ़ाई का काम कैसे मिले; बच्चे संभालने का काम; बुज़ुर्गों की देखभाल का काम; मरीज़ की देखभाल का काम; पार्ट टाइम घर का काम; घरेलू नौकरी के लिए मोबाइल नंबर चाहिए; इसमें सैलरी कितनी है | Title, H1, kinds of work, questions 1, 2, 3 and 5 |
| `/mr/jobs/` | घरकाम कसे मिळेल | घरकाम पाहिजे; स्वयंपाकाचे काम कसे मिळवावे; घर साफसफाईचे काम; धुणी भांडी काम; मुले सांभाळण्याचे काम; रुग्णाची देखभाल काम; पार्ट टाइम घरकाम | Title, H1, kinds of work, questions 1, 2 and 4 |
| `/kn/jobs/` | ಮನೆ ಕೆಲಸ ಬೇಕಾಗಿದೆ | ಮನೆ ಕೆಲಸ ಬೇಕು; mane kelasa jobs; ಅಡುಗೆ ಕೆಲಸ; ಬೆಂಗಳೂರಿನಲ್ಲಿ ಕೆಲಸ ಬೇಕಾಗಿದೆ; ಪಾರ್ಟ್ ಟೈಮ್ ಕೆಲಸ; ಮಗು ನೋಡಿಕೊಳ್ಳುವ ಕೆಲಸ | Title, description, H1, kinds of work, questions 1 and 2. All were Google suggestions on 1 January 2027 |

People searching to **hire** a helper belong on the customer pages. These pages never target "maid near me" or "hire a cook".

## Technical SEO

- Self-referencing canonical on each page.
- `hreflang` en, hi, mr, kn and `x-default` (English), the same set on all four pages.
- `<html lang>` en-IN, hi-IN, mr-IN, kn-IN and matching `og:locale`.
- Structured data: `WebPage` (with `inLanguage`) and `BreadcrumbList`.
- No customer App Store banner. No client JavaScript of our own.
- First visit is about 55–62 KB in total, images included.

## Measurement

| Step | Tool | What to read |
| --- | --- | --- |
| Seen and clicked in Google | Search Console | Pages `/jobs/`, `/hi/jobs/`, `/mr/jobs/`, `/kn/jobs/`: impressions, clicks, queries |
| Taps on the download button | GA4 | Event `partner_app_download_click`; `placement` = `jobs_<en, hi, mr or kn>_<hero, steps, sticky or closing>` |
| Store visits and installs | Play Console for MeeHelp Partner | Source `meehelp_website`, medium `organic`, campaign = the same placement |
| Registrations | MeeHelp reports | Weekly totals only; they cannot be split by source today |

## Release steps (only after business approval)

The steps below are for the first three languages. `/kn/jobs/` can follow on its own: release it only after a native
Kannada speaker has read it, then do the same steps for that one path.

1. Set `publishStatus: "published"` for the three pages (`en`, `hi`, `mr`) in `src/data/helper-jobs.ts`.
2. Add `/jobs/`, `/hi/jobs/` and `/mr/jobs/` to `firstRelease` in `src/data/release-plan.ts`.
3. Change the page count from 17 to 20 in `scripts/seo-check.ts`, `tests/unit/release-review.test.ts` and
   `.github/workflows/website-v2-release-check.yml`, and add the paths to the approved list in that test.
4. Update the "in review" tests in `tests/unit/helper-jobs.test.ts`.
5. Allow the MeeHelp Partner store link on the three pages in `scripts/hosting-smoke.mjs`.
6. Check every amount and the sign-up steps in the live MeeHelp Partner app again.

Steps 1–3 were rehearsed in a separate copy: 20 pages, 0 errors. The sitemap gains exactly:

```xml
<url><loc>https://meehelp.in/jobs/</loc></url>
<url><loc>https://meehelp.in/hi/jobs/</loc></url>
<url><loc>https://meehelp.in/mr/jobs/</loc></url>
```

Publishing also switches on the proposed links: **Find work** in the header and phone menu, and a **Looking for work?**
column in the footer with all three languages. Nothing else on the customer pages changes.

## Before publishing

- A native Hindi speaker and a native Marathi speaker read the pages, and a native Kannada speaker reads `/kn/jobs/`.
- Known issue in the Partner app (not changed): its Kannada label for "maid" means gardener. Correct the app
  text before inviting many Kannada readers.
- The business confirms that the three illustrations, taken from the MeeHelp apps, may be used on the website.
- Someone walks through sign-up on a phone, in the app version that is live on that day.
