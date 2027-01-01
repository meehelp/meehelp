# Release candidate: mobile download bar

**Status: approved on 31 December 2026 for this change only. Not yet installed: it has to be run on the web server by hand.**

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

Since 1 January 2027 a new build prints "© 2027" in the footer, so its fingerprints no longer match the lists here.
The installer is not affected: it edits the live files and does not use a new build.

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

## Install this before the January release

This installer accepts only the 19 October files. If any other page is released first, it stops and changes nothing.
After it is installed, the January release and its rollback must be built from the corrected pages.
See [the January release](../january/README.md).

## Install

`mobile-bar.py` does the whole job in one file, so nothing has to be copied to the server first. It holds the style edit
and the fingerprints of all 25 public files before and after. The release instructions give the exact download address,
pinned to one commit, and the file's SHA-256.

```bash
sudo python3 mobile-bar.py check
```

```bash
sudo python3 mobile-bar.py install
```

`check` only reads. It finds the folder in Apache's own settings and stops if any file is not the 19 October version.
`install` checks again, saves a full copy on the same disk, makes the edit in 17 files and compares each one with the
reviewed release. It then asks the server for every page and for the unpublished addresses. If anything is unexpected, it
puts the old files back by itself. It does not restart anything or touch Apache, DNS, the network, the API, the database
or the apps.

`release.sh` with the built pages in `MeeHelp_Mobile_Bar_Release.zip` gives the same result and stays as the second way.

## Check after the install

1. Open the homepage and `/maid/` on a real Android phone and a real iPhone. Both buttons must be whole.
2. Tap each button once. The MeeHelp customer app must open in the right store.
3. In Google Analytics, Realtime, look for two `app_download_click` events.
4. Open `/robots.txt` and `/sitemap.xml`. The sitemap must still list 15 pages.
5. Do not ask Google to index anything again. No text changed.

## Rollback

```bash
sudo python3 mobile-bar.py rollback
```

This puts back the saved copy in `/var/backups/meehelp/before-mobile-bar` and verifies it against the 19 October
version. Roll back at once if a page does not load, a button does not open its store, or either event is missing.
Keep the saved copy until the next release. Do not use this rollback after the January release: it would also undo those pages.

## Cost

No new server, storage, service or tool. The saved copy takes about 1 MB on the existing disk.
