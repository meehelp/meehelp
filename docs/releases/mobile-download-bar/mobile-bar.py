#!/usr/bin/env python3
"""MeeHelp website: mobile download bar release, in one file. Run on the web server:

  sudo python3 mobile-bar.py check      reads only: are all 25 files still the 19 October version?
  sudo python3 mobile-bar.py install    saves a copy, makes the one style edit in 17 files, tests, undoes itself on failure
  sudo python3 mobile-bar.py rollback   puts the saved copy back

It edits nothing but the style text below. It never touches Apache, DNS, the network, the API, the database or the apps,
and it restarts nothing. Each edited file must end up byte for byte equal to the reviewed release candidate.
"""
import glob, hashlib, os, re, shutil, subprocess, sys

SITE = os.environ.get('SITE', '')                 # normally empty: the folder is found from Apache's own settings
KEEP = os.environ.get('KEEP', '/var/backups/meehelp/before-mobile-bar')
HOST = 'meehelp.in'

EDITS = [
    (b'22rem){.sticky-app-bar__text{display:none',
     b'32rem){.sticky-app-bar__text{display:none'),
    (b'.sticky-app-bar .store-buttons--compact{flex-wrap:nowrap',
     b'.sticky-app-bar .store-buttons--compact{flex-wrap:wrap;flex:1 1 0}.sticky-app-bar .store-button{flex:1 1 0;justify-content:center;gap:.45rem;padding-inline:.5rem'),
]

# file, fingerprint of the 19 October version, fingerprint of the reviewed release ("-" = this file does not change)
FILES = [line.split() for line in """
404.html 481f1acb373f35ab9f7bba0e14bb5e61c17da2cef9f73dfe0314e6d67c4e28fe 32e133f8b79145f2bf13115fdc7ef2a7c8dcd2c997ad78f767dd63e0817b7f92
app-ads.txt 6d0c53114c68e4194898094726166e782b7a23e4ef0c34b540f81554694b6984 -
apple-icon.png a19c521c62ebe6c6dadcef33c58c255bcccc818e2e8119a2e574913570504d83 -
babysitter-nanny/index.html d1f6392ad06cfefa1fd60ee3d7b4a9419e2902c2405259a894b883db60425db6 d6a5986bd51afe19b0f2adefee800bead320b149505eb482279e546131b123dc
brand/meehelp-logo.png d9c284c64c9a77c0357a2541e5a84a326e452fa0913d0f2b9eee861d52a1e9a9 -
cook/index.html c6f98093d3e19238889fd42583414757a25e2274d699d2fe53ad28caf9856adf 40add53e84cf4ef5bdf89a4a2a969484ae7e8da08904a7ea7070da2094dce510
cook/mumbai/index.html 7c5fe300ce349d449079b66c210168ee4ac3b74f68dbef986f29ba42c4f2e863 8696d7656280df051a48a0cb1f7430ebadc5d038f7b8dee7a1e57964b06454d0
elder-care/index.html 348e48c0f3e2b2620c4b897373ca0604587a7e92ed1ab7a7640ca7a72bf2ad42 8a850516dba394684f9a37d0ed08ab83f6f6a4aa65ed179a4269cae655b505fc
fonts/Lexend-SemiBold.ttf b7bbc0e77d85d03aea413a1b8ea571f9d82ca49994d9c62ba53e64fe7a755e05 -
hourly-babysitter/index.html 192f042e77043903faf2af6e474b0890cff7c13c426f656b1f40dd414b18df84 aecfe962f27919152d723a551b8bcfbba8dd1bcfa22fdf4294fa28a81b386756
hourly-cook/index.html 1fbbb88b42083fd83c76f8e897ab02d11746f8e894d1a816a487954764e2d04e 189d212a7f8addc113f435d44b5947622e291089faf37424e7c4d936ece0bf1d
hourly-elder-care/index.html 4e1a6f5e3bcedd2933876c5768d1e61e2f90dccd4cafecfa7c067d09458fa306 402897e6fb166ef386eb3a0b2745454ac9d72839a0ba448267185cf2caa03eef
hourly-maid/index.html 61ebb37fbd423b6f677498dda575c4e28b9ba81cfe23c5b15a7d23ec3db41746 f94bea87bc8506502638941caae1d75991bb7db0bae36e0291813e60ed8ecdd0
hourly-patient-care/index.html a689709342e4cee90170934b0dbb814d49e041bdfd3a2db18bc88b7a683b7319 4b39cd91a94b736c1b2d3eb2f6437434435bf47d17cd218627d64d74fb67531a
icon.png 5f7ba75a1692fe73bd6195c5ff9c485df2c840b8dcf78e30ebafbe49dbd280b7 -
index.html 8ff0228f55966919b12cc61c368c822aa962f3e0534500c60edb47643590ee8b 76edf7e029d56707b024987756dde0a01bbe12fb9739d5516722961a4c44c067
maid/delhi-ncr/index.html 6402ede5e64c5bfc1c547e5166df9aac2472163720afdba9f23cfe4010192ed6 0b669b65d8d14b6bead9a952561e94459400def0dba470d7a6f44493160fdc7e
maid/index.html 3af63ac092c478e66654823a4fe69811c9408fa8dfcb36c4a30e4a453ef7222e a92a739975e977c3d3defaad04799d717c6526876a4aac364ac445f4c27331e0
maid/mumbai/index.html 28c1d54c7a2be2e7f7ce3b0f358dbca516e4fa90aa74b1e442472a9ff694cb49 3393f26db7c0a756a7b8a66fbe829a688faebe159cccb45807f2ad33e1d4eb8e
og/meehelp-og.png dd5d5dbc59fa1b47a5cccc22b976150b97981410f972e800c055ec51d97113b4 -
patient-care/index.html 31c66d8dccfc2deb9ca22f5d2d14f99b510d4ec64ceefaa17e5e4c052011a0aa 1786a681266ba58322b8ab910248e570d55f56a729020184cb51997dc18e370a
pricing/index.html f1f48ce3896631ece27e30362b1951e4cb8488fc34b7dbbeeecd1abf9c7452b1 0bd8b2211cb9c2f716eed25697c5ed3db7d412538ca61ec3159c2b4b0a979a3c
privacy-policy/index.html adf6ba71ef781cd0055fce10b6cee54c39be9456e8a1ddc805c257f5987f9a2f fb8a9d22c9e1c9120797bfc5267e67b044d7cec7871ea6789b096a020d31968f
robots.txt 8ec556bef8a310b60847774e7fd86257c05e31c5f32c35985fcc0319384c1c1c -
sitemap.xml 533b2bc58190531ebfb066946a8baebc57bec33374a103522ce705134cafa0ac -
""".strip().splitlines()]

# built or drafted pages that must stay unpublished
UNPUBLISHED = 'one-time-cleaning/ maid-salary/mumbai/ jobs/ hi/jobs/ mr/jobs/ home-options/a/ maid/kolkata/ maid/pune/'.split()


def sha(data): return hashlib.sha256(data).hexdigest()


def read(path):
    with open(path, 'rb') as f: return f.read()


def stop(msg): print('\nSTOP: ' + msg); sys.exit(1)


def differ(root, want):
    """Files under root that are missing or do not have the wanted fingerprint. want: 1 = 19 October, 2 = release."""
    bad = []
    for row in FILES:
        p, h = os.path.join(root, row[0]), row[want] if row[want] != '-' else row[1]
        if not os.path.isfile(p) or sha(read(p)) != h: bad.append(row[0])
    return bad


def extra(root):
    known = {row[0] for row in FILES}
    return sorted(q for d, _, fs in os.walk(root) for f in fs for q in [os.path.relpath(os.path.join(d, f), root)] if q not in known)


def put(name, data):
    """Replace one file in a single step, keeping its owner and permissions."""
    p, new = os.path.join(SITE, name), os.path.join(SITE, name + '.new')
    st = os.stat(p)
    try:
        with open(new, 'wb') as f: f.write(data); f.flush(); os.fsync(f.fileno())
        os.chmod(new, st.st_mode & 0o7777); os.chown(new, st.st_uid, st.st_gid)
        os.replace(new, p)
    finally:
        if os.path.exists(new): os.remove(new)


def restore():
    for name, _, new in FILES:
        if new != '-' and read(os.path.join(KEEP, name)) != read(os.path.join(SITE, name)): put(name, read(os.path.join(KEEP, name)))
    return differ(SITE, 1)


def fetch(path):
    """Ask this server's own Apache for a public address. Returns (status, body), or None if it cannot be asked."""
    try:
        r = subprocess.run(['curl', '-s', '--noproxy', '*', '--max-time', '20', '--resolve', HOST + ':443:127.0.0.1', '-w', '\n%{http_code}', 'https://' + HOST + '/' + path], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    except OSError: return None
    if r.returncode: return None
    body, code = r.stdout.rsplit(b'\n', 1); return int(code), body


def served():
    """What visitors get. Returns (list of problems, number of pages that could not be asked)."""
    bad, unasked = [], 0
    for name, old, new in FILES:
        r = fetch(name[:-10] if name.endswith('index.html') else name)
        if r is None: unasked += 1
        elif r[0] != 200 and name != '404.html' or sha(r[1]) != (old if new == '-' else new): bad.append(name)
    for page in UNPUBLISHED:
        r = fetch(page)
        if r is None: unasked += 1
        elif r[0] != 404: bad.append(page + ' answers %d but must not be public' % r[0])
    return bad, unasked


def find_site():
    """The folder Apache serves that holds a complete copy of either version. Falls back to the documented folder."""
    for r in roots():
        if not differ(r, 1) or not differ(r, 2): return r
    return '/var/www/meehelp-v2'


def check():
    if not os.path.isfile(os.path.join(SITE, 'index.html')):
        print('Folders named in the Apache settings:', ', '.join(roots()) or 'none found')
        stop('no website found in ' + SITE + '. Nothing was changed.')
    if not differ(SITE, 2): stop('the release is already installed. Nothing was changed.')
    bad = differ(SITE, 1)
    if bad: stop('%d file(s) are not the 19 October version: %s. Nothing was changed.' % (len(bad), ', '.join(bad)))
    print('Files: all 25 match the 19 October version.')
    if roots() and os.path.realpath(SITE) not in [os.path.realpath(r) for r in roots()]:
        stop('Apache serves %s, not %s. Nothing was changed.' % (', '.join(roots()), SITE))
    print('Folder: ' + SITE + (' is the one Apache serves.' if roots() else ' (Apache settings not found, so not compared).'))
    print('Other files in the folder, left alone: ' + (', '.join(extra(SITE)) or 'none'))
    free = shutil.disk_usage(os.path.dirname(SITE)).free // 2 ** 20
    if free < 50: stop('only %d MB free on the disk. Nothing was changed.' % free)
    print('Disk: %d MB free. The saved copy needs about 1 MB.' % free)


def roots():
    found = []
    for conf in glob.glob('/etc/apache2/sites-enabled/*'):
        try: found += re.findall(r'^\s*DocumentRoot\s+"?([^"\s]+)', read(conf).decode('utf-8', 'replace'), re.M)
        except OSError: pass
    return sorted(set(found))


def install():
    check()
    if os.path.exists(KEEP): stop(KEEP + ' already exists. Nothing was changed.')
    after = {}
    for name, _, new in FILES:                       # prepare everything in memory first
        if new == '-': continue
        data = read(os.path.join(SITE, name))
        for a, b in EDITS:
            if data.count(a) != 1: stop('the style text was not found exactly once in ' + name + '. Nothing was changed.')
            data = data.replace(a, b)
        if sha(data) != new: stop('the edited ' + name + ' is not the reviewed version. Nothing was changed.')
        after[name] = data
    os.makedirs(os.path.dirname(KEEP), exist_ok=True)
    subprocess.run(['cp', '-a', SITE, KEEP], check=True)
    if differ(KEEP, 1): stop('the saved copy is not complete. The website was not changed.')
    print('Saved copy: ' + KEEP)
    others, why = extra(SITE), ''
    try:
        for name in after: put(name, after[name])
        if differ(SITE, 2): why = 'files differ from the reviewed release: ' + ', '.join(differ(SITE, 2))
        elif extra(SITE) != others: why = 'unexpected files appeared'
        else:
            bad, unasked = served()
            if bad: why = 'the website served something unexpected: ' + ', '.join(bad)
    except Exception as e: why = 'an error stopped the install: %s' % e
    if why:
        left = restore()
        stop(why + '.\n' + ('The 19 October version is back in place.' if not left else 'COULD NOT RESTORE ' + ', '.join(left) + '. Copy them back from ' + KEEP))
    print('Edited: %d files. All 25 now equal the reviewed release.' % len(after))
    print('Served by this server: ' + ('all correct, unpublished pages still "not found".' if not unasked else '%d address(es) could not be asked from here. The outside check covers them.' % unasked))
    print('\nOK: INSTALLED. Send this text back for the outside check.')


def rollback():
    if not os.path.isdir(KEEP) or differ(KEEP, 1): stop('no complete saved copy in ' + KEEP + '. Nothing was changed.')
    left = restore()
    if left: stop('some files still differ: ' + ', '.join(left) + '. Copy them back from ' + KEEP)
    print('OK: ROLLED BACK. All 25 files are the 19 October version again.')


if __name__ == '__main__':
    what = sys.argv[1] if len(sys.argv) == 2 else ''
    SITE = SITE or find_site()
    if what == 'check': check(); print('\nOK: READY TO INSTALL. Nothing was changed.')
    elif what == 'install': install()
    elif what == 'rollback': rollback()
    else: print(__doc__); sys.exit(2)
