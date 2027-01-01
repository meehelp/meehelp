# Homepage options (for review, not published)

The homepage is still `src/data/home.ts` and `src/pages/index.astro`. The three options live in
`src/data/home-options.ts` and render at `/home-options/a/`, `/b/` and `/c/` in development and preview builds only.
Production and release-review never build them. They are `noindex`, outside the sitemap and linked from nowhere.

The address stays `/` whichever is chosen. No other address changes.

| | Today | A. App first (recommended) | B. Hire first | C. Every day or by the hour |
| --- | --- | --- | --- | --- |
| **Title** | MeeHelp – Hire Maids, Cooks & Nannies or Book Hourly Help | House Help App: Hire Maids, Cooks & Nannies \| MeeHelp | Hire a Maid, Cook or Nanny Online \| MeeHelp Maid App | Maid Service App: Every Day or by the Hour \| MeeHelp |
| **Meta description** | Find and hire maids, cooks, nannies, elder care and patient attendants directly, or book a one-time clean or hourly help in the MeeHelp app. | MeeHelp is a house help app for eight Indian cities. Find and hire a maid, cook, nanny or care attendant directly, or book hourly help or a one-time clean. | Hire a maid, cook or nanny online with the MeeHelp maid app. See helpers near you, contact them directly and agree the salary yourself. Hourly help too. | Need a maid or cook every day, or just for a few hours? On the MeeHelp maid service app, hire a helper directly or book hourly help and one-time cleaning. |
| **H1** | Hire a helper directly, or book help by the hour | The house help app for maids, cooks and nannies | Hire a maid, cook or nanny online, directly | A maid or cook every day, or just for a few hours |
| **Opening** | MeeHelp gives you two ways to get help at home. Find a maid, cook, nanny or care attendant and hire them yourself — or book help in the app: a one-time clean, or a few hours of help scheduled ahead. | MeeHelp gives you two ways to get help at home. Find a maid, cook, nanny or care attendant near you and hire them yourself. Or book help in the app: a one-time clean, or a few hours scheduled ahead. | See helpers near your address, call the ones you like, and agree the work and salary with them yourself. Need help just once? You can book by the hour too. | MeeHelp is a maid service app for both needs. Hire someone who comes every day and agree the salary yourself. Or book help for a single visit. |
| **Internal links** | 5 hire hubs, 5 hourly pages, plans, one-time cleaning | The same, plus Maid in Mumbai, Maid in Delhi NCR, Cook in Mumbai | The same as A, plus maid salaries in Mumbai | The same as today |
| **First on a phone** | Two ways to get help, then the store buttons | Store buttons, then five large icons | Store buttons, then five large icons | A comparison of the two ways |

"Today" is the live text. One-time cleaning is linked only in the approved, unreleased homepage.

## Main phrase for each option

| Phrase | Where it belongs |
| --- | --- |
| house help app | A (title, H1, description) |
| maid app | A by meaning; B by name |
| maid service app | C by name. MeeHelp does not employ helpers, so A and B do not call MeeHelp a maid service. A answers the question "Is MeeHelp a maid app or a maid service?" |
| cooking maid app | Already strong on `/`. Every option keeps "cooks" in the title or H1 and answers "Can I find a cook or cooking maid in the app?" |
| hire maid online | B by name. `/maid/` stays the page for hiring a maid |
| hourly maid service | `/hourly-maid/`, linked from every option. The homepage does not target it |

## If one is chosen

1. Copy its title, description, H1, opening and questions into `src/data/home.ts`, and its opening section into
   `src/pages/index.astro`.
2. The city links reverse an earlier decision (Phase 4.5: city pages are linked only from their hub). Confirm that first.
3. Delete `src/data/home-options.ts`, `src/components/home-options/`, `src/pages/home-options/`,
   `src/styles/home-options.css`, `tests/unit/home-options.test.ts` and the exception in `scripts/seo-check.ts`.
4. Change the homepage alone, then change nothing else on it for four weeks, so the effect can be read.
