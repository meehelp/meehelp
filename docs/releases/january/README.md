# January release: three maid pages and the Mumbai pay guide

**Status: not built and not approved. It waits for the mobile download bar correction.**

On 1 January 2027 all 25 public files were still the 19 October version, so the mobile correction was not installed.

## The order cannot be swapped

| If this happens | Result | Tested on copies of the site, 1 January 2027 |
| --- | --- | --- |
| January pages are installed first | The mobile installer refuses to run. It accepts only the 19 October files | `STOP: 1 file(s) are not the 19 October version: maid/index.html` |
| The mobile correction is installed, then January is rolled back with 19 October pages | `/maid/`, `/maid/mumbai/` and `/maid/delhi-ncr/` lose the correction. The store buttons are cut off again on small phones | 3 of 25 files no longer match the corrected version |
| `mobile-bar.py rollback` is used after January | The three changed pages and the sitemap go back to 19 October, and the pay guide stays online without its links | Read from the script. It always restores all 25 files |

## Steps

1. Install the mobile correction. See [mobile-download-bar](../mobile-download-bar/README.md).
2. Run `python3 docs/releases/january/baseline.py`. It reads the public site and must answer `READY TO BUILD`.
3. Keep `mobile-download-bar/SHA256SUMS.release` as the new "live today" list.
4. Build the release **from the corrected live version**, not from the working branch.
5. Build the rollback from the same version.
6. Write new fingerprints for both. Earlier January fingerprints are void.
7. Run the checks below, then ask for approval.
8. Install. Run the same checks on the live site.

## What may change

| File | Change |
| --- | --- |
| `/maid-salary/mumbai/` | New page |
| `/maid/mumbai/` | One link to the pay guide. One new answer: is MeeHelp a maid agency in Mumbai? |
| `/maid/` | One answer about full-time and 24-hour help |
| `/maid/delhi-ncr/` | Three answers: finding a full-time maid in Delhi, Noida or Gurgaon, what a maid there charges (no amount is stated), and is MeeHelp a maid agency there? |
| `/sitemap.xml` | 16 addresses instead of 15 |

Nothing else. The two "maid agency" answers came with the business's reviewed package and were added to this branch on
2 January 2027. The business still has to approve their text. The same kind of answer on `/maid/bengaluru/` is not in this
release. The rollback holds the corrected `/maid/`, `/maid/mumbai/` and `/maid/delhi-ncr/`, the 15-address sitemap, and
removes the pay guide.

### Why the homepage is not in the list

The 1 January version of this page listed the homepage and left out `/maid/delhi-ncr/`. That was a mistake. The reviewed
package had it right.

- No release page links the homepage to the pay guide. The link exists only in the unapproved homepage designs.
- The homepage brings most Google clicks and is the measure of the recovery, so it stays unchanged in January.
- Homepage Option A is a separate decision, after the recovery is stable.

### Why the working branch must not be released as it is

Its production build also contains work that is not approved for January:

- `/one-time-cleaning/`, and links to it from `/` and `/hourly-maid/`
- changed links to `/hourly-maid/` on `/maid/`
- a rewritten `/hourly-maid/`
- draft answers on `/babysitter-nanny/`, `/cook/` and `/cook/mumbai/`
- new type and picture files

## Checks before approval

- [ ] `baseline.py` answers `READY TO BUILD`
- [ ] Only the five files above differ from the live site. Every other file is identical, byte for byte
- [ ] The corrected download bar style is in all four release pages **and** in the three rollback pages
- [ ] The pay guide has no year in its title, headline, description or table heading
- [ ] The business has approved the Mumbai pay ranges for release
- [ ] The business has approved the two "maid agency" answers, or they are left out of the build
- [ ] The build used the Analytics measurement ID. Without it the pages lose their Analytics tag without any warning
- [ ] No link leads to `/one-time-cleaning/` or to another unpublished page
- [ ] `/maid/mumbai/` links to the pay guide, and the guide links back
- [ ] The homepage is byte for byte the corrected live version
- [ ] Store buttons are whole at 320, 360, 375, 390, 412 and 430 px, on the new pages and on the rollback pages
- [ ] Install, failure half way and rollback are rehearsed on a copy of the corrected site
- [ ] The installer accepts the corrected version only, and refuses 19 October and anything else
- [ ] The outside check expects 16 addresses and no longer expects "not found" for the pay guide

The footer year comes from the build date. Pages built in 2027 say 2027 and the untouched pages say 2026 until the next
full release. This is harmless, but it changes fingerprints, so nobody should rebuild a page after approval.

## Pay guide: the year

The title no longer names a year. On 1 January 2027 a search found no published 2027 figures for Mumbai, only 2025 and
2026 ones, so "2027" could not be supported. The page shows "Last reviewed October 2026" instead. The same rule now covers
the unpublished Delhi NCR and Bengaluru guides, and a test stops a year from coming back.

Do not change `evidenceReviewedOn` without a new review of every source. The ranges must be reviewed again by
22 October 2027, or the page cannot be published.
