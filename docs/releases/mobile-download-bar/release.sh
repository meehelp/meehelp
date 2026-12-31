#!/bin/bash
# MeeHelp website: mobile download bar release (styles only).
# Run on the web server from inside this folder:
#   sudo bash release.sh check      reads only: confirms the server still has the 19 October version
#   sudo bash release.sh install    saves a copy, then replaces the 17 page files
#   sudo bash release.sh rollback   puts the saved copy back
# The website folder is /var/www/meehelp-v2. For another folder:  sudo SITE=/path bash release.sh check
# No web server restart, no settings, database, API or app files are touched.
set -euo pipefail
cd "$(dirname "$0")"
KIT=$PWD
SITE=${SITE:-/var/www/meehelp-v2}
KEEP=${KEEP:-/var/backups/meehelp/before-mobile-bar}

die() { echo "STOP: $*" >&2; exit 1; }
matches() { (cd "$1" && sha256sum --quiet --strict -c "$2") ; }

[ -f "$SITE/index.html" ] || die "no website found in $SITE. Nothing was changed."
(cd site && sha256sum --quiet --strict -c "$KIT/SHA256SUMS.release") || die "this kit is damaged. Nothing was changed."

put() { # put <from>: replace only the page files that differ, each in one step
  while read -r _ f; do
    cmp -s "$1/$f" "$SITE/$f" && continue
    cp "$1/$f" "$SITE/$f.new"
    chown --reference="$SITE/$f" "$SITE/$f.new"
    chmod --reference="$SITE/$f" "$SITE/$f.new"
    mv -f "$SITE/$f.new" "$SITE/$f"
    echo "  replaced $f"
  done < "$KIT/SHA256SUMS.release"
}

case "${1:-}" in
  check)
    matches "$SITE" "$KIT/SHA256SUMS.live" || die "the server does not hold the 19 October version. Nothing was changed."
    echo "OK: all 25 files match the 19 October version. Ready to install." ;;
  install)
    matches "$SITE" "$KIT/SHA256SUMS.live" || die "the server does not hold the 19 October version. Nothing was changed."
    [ ! -e "$KEEP" ] || die "$KEEP already exists. Nothing was changed."
    mkdir -p "$(dirname "$KEEP")"
    cp -a "$SITE" "$KEEP"
    matches "$KEEP" "$KIT/SHA256SUMS.live" || die "the saved copy is not complete. The website was not changed."
    echo "Saved copy: $KEEP"
    if put site && matches "$SITE" "$KIT/SHA256SUMS.release"; then
      echo "OK: installed. Now check the website on a phone."
    else
      echo "The install did not finish. Putting the saved copy back." >&2
      put "$KEEP"
      matches "$SITE" "$KIT/SHA256SUMS.live" && die "install failed. The 19 October version is back in place."
      die "install failed and the saved copy could not be restored. Copy $KEEP back by hand."
    fi ;;
  rollback)
    matches "$KEEP" "$KIT/SHA256SUMS.live" || die "no complete saved copy in $KEEP. Nothing was changed."
    put "$KEEP"
    matches "$SITE" "$KIT/SHA256SUMS.live" || die "some files still differ. Copy $KEEP back by hand."
    echo "OK: the 19 October version is back." ;;
  *) echo "Use: sudo bash release.sh check | install | rollback"; exit 2 ;;
esac
