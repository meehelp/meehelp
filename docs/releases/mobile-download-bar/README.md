# Release candidate: mobile download bar

**Status: prepared, not approved for release, not deployed.**

One style change to the live website, so that the Google Play and App Store buttons fit every phone.
No page text, address, link, picture or analytics changes.

**One visible side effect.** The small label "Get the MeeHelp app" beside the buttons is now hidden on screens up to
512 px wide, so that both buttons fit. Live today it is hidden only up to 352 px. The words stay in the page, and
each button still names its store.

## What is live today

The live site is the build of commit `8427dff` (19 October 2026). On 31 December 2026 all 25 public files
were downloaded and compared with a fresh build of that commit: every file is identical, byte for byte.

## What the candidate is

`8427dff` plus the one commit `7cc4f6d` (13 lines added, 2 removed, in `src/styles/global.css`), and nothing else.
To build it again:

```bash
git worktree add --detach ../mobile-bar 8427dff
cd ../mobile-bar && git cherry-pick 7cc4f6d && npm ci
GA4_MEASUREMENT_ID=G-07TZPSFJ8Y npm run build:production
```

The styles sit inside each page, so 17 page files change by 105 bytes each: the 15 pages in the sitemap,
the privacy policy and the "not found" page. The other 8 public files are identical to the live ones.

## Checks passed on the candidate

| Check | Result |
| --- | --- |
| Difference from the live pages outside the style block | None, on all 17 page files |
| Store buttons on 16 pages at 320, 360, 375, 390, 412 and 430 px | 600 of 600 fully visible and clickable. Live today: 32 cut off (360 and 375 px, all 16 pages) |
| Download events, Android and iPhone, on every page and width | 96 of 96 correct |
| Rest of each page at 375, 768 and 1280 px | Identical pixel for pixel, 51 of 51 |
| Sitemap | 15 addresses, identical to live |
| robots.txt, app-ads.txt | Identical to live |
| Canonical address, title, description, H1, structured data, internal links | Identical to live. Each canonical points to its own page |
| Google Play and App Store addresses | Identical to live. Both open the MeeHelp customer app |
| Unreleased pages in the package | None |
| Repository checks (types, 119 tests, search checks) | 0 errors. 77 warnings, all on unpublished preview pages |
| Install and rollback rehearsed on a copy of the live files | Passed, including a damaged kit, a wrong version and a failure half way |

Not tested: a real phone, and Safari on iPhone. Tests ran in Chromium at phone sizes.

## Install

Needs separate written approval. The built pages (`site/`) are in the delivered package
`MeeHelp_Mobile_Bar_Release.zip`, not in this repository. Copy the unpacked package to the web server, then from inside it:

```bash
sudo bash release.sh check
```

```bash
sudo bash release.sh install
```

`check` only reads. It stops if the server holds anything other than the 19 October version.
`install` saves a full copy first, replaces the 17 page files one by one, verifies them, and puts the
old files back by itself if anything fails. It does not restart Apache or touch its settings, the API,
the database or the apps.

The script expects the website in `/var/www/meehelp-v2`, as written in `docs/APACHE-DEPLOYMENT.md`.
The server itself was not opened, so `check` is what confirms the folder.

## Check after the install

1. Open the homepage and `/maid/` on a real Android phone and a real iPhone. Both buttons must be whole.
2. Tap each button once. The MeeHelp customer app must open in the right store.
3. In Google Analytics, Realtime, look for two `app_download_click` events.
4. Open `/robots.txt` and `/sitemap.xml`. The sitemap must still list 15 pages.
5. Do not ask Google to index anything again. No text changed.

## Rollback

```bash
sudo bash release.sh rollback
```

This puts back the saved copy in `/var/backups/meehelp/before-mobile-bar` and verifies it against the 19 October
version. Roll back at once if a page does not load, a button does not open its store, or either event is missing.
Keep the saved copy until the next release.

## Cost

No new server, storage, service or tool. The saved copy takes about 1 MB on the existing disk.
