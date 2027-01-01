#!/usr/bin/env python3
"""Which version of the website is live? Reads the 25 public files and compares them with the two known versions.

  python3 docs/releases/january/baseline.py

It only reads public pages. The January package may be built only when the answer is "READY TO BUILD".
"""
import hashlib, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

SUMS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mobile-download-bar')


def load(name):
    return {path[2:]: digest for digest, path in (line.split() for line in open(os.path.join(SUMS, name)))}


def fetch(path):
    address = 'https://meehelp.in/' + (path[:-len('index.html')] if path.endswith('index.html') else path)
    request = urllib.request.Request(address, headers={'User-Agent': 'release-check', 'Cache-Control': 'no-cache'})
    try:
        with urllib.request.urlopen(request, timeout=30) as answer:
            return path, hashlib.sha256(answer.read()).hexdigest()
    except OSError as problem:
        return path, f'not read ({problem})'


october, mobile = load('SHA256SUMS.live'), load('SHA256SUMS.release')
with ThreadPoolExecutor(6) as pool:
    now = dict(pool.map(fetch, october))

as_october = [p for p in now if now[p] == october[p]]
as_mobile = [p for p in now if now[p] == mobile[p]]
other = [p for p in now if now[p] not in (october[p], mobile[p])]
print(f'Same as 19 October 2026:        {len(as_october)} of {len(now)}')
print(f'Same as the mobile correction:  {len(as_mobile)} of {len(now)}')
for path in other:
    print(f'Neither version: {path}' + (f' {now[path]}' if now[path].startswith('not') else ''))

if len(as_mobile) == len(now):
    print('READY TO BUILD: the mobile correction is live. Build the January release and its rollback from it.')
elif len(as_october) == len(now):
    print('WAIT: the mobile correction is not installed. Do not build or install the January release.')
else:
    sys.exit('STOP: the live site is neither version. Find out what changed first.')
