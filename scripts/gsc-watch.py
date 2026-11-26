#!/usr/bin/env python3
"""
Snapshots Search Console performance for the Sober Girl pages we are watching, and diffs it against an earlier snapshot.
Auth is gcloud application-default credentials. Site: sc-domain:shipailab.com.

    python3 scripts/gsc-watch.py                          # 14-day window ending 2 days ago, saved to research/gsc/watch-<end>.json
    python3 scripts/gsc-watch.py --compare research/gsc/watch-2026-10-28.json   # same, plus a per-page diff against that snapshot

Groups:
  days     the "X days without alcohol / X days sober" pages that were retitled (check 2 weeks after the change)
  head     pages stuck at 60+ that need authority, not articles
  de       the German pages (/de/sobergirl/...), which rank 8 to 16 for "tage ohne alkohol leberwerte" queries
"""
import json
import re
import subprocess
import sys
import urllib.parse
import urllib.request
from datetime import date, timedelta
from pathlib import Path

SITE = 'sc-domain:shipailab.com'
API = f'https://searchconsole.googleapis.com/webmasters/v3/sites/{urllib.parse.quote(SITE, safe="")}/searchAnalytics/query'
OUT = Path(__file__).resolve().parent.parent / 'research' / 'gsc'

HEAD = ['best-app-to-quit-drinking', 'sobriety-calculator', 'best-sober-tracker-apps']
DAYS = re.compile(r'^/sobergirl/\d+-(hours?|days?|weeks?|months?|years?)-(sober|without-alcohol)$|^/sobergirl/(\d+-)?(day|week|month|year)s?-sober$')


def token() -> str:
    return subprocess.run(['gcloud', 'auth', 'application-default', 'print-access-token'], check=True, capture_output=True, text=True).stdout.strip()


def query(tok: str, start: date, end: date, dims: list[str]) -> list[dict]:
    body = {
        'startDate': start.isoformat(),
        'endDate': end.isoformat(),
        'dimensions': dims,
        'rowLimit': 5000,
        'dimensionFilterGroups': [{'filters': [{'dimension': 'page', 'operator': 'contains', 'expression': '/sobergirl'}]}],
    }
    req = urllib.request.Request(API, json.dumps(body).encode(), {'Authorization': f'Bearer {tok}', 'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(req, timeout=60)).get('rows', [])


def path_of(url: str) -> str:
    return urllib.parse.urlparse(url).path


def group_of(path: str) -> str | None:
    if path.startswith('/de/sobergirl'):
        return 'de'
    if path.removeprefix('/sobergirl/') in HEAD:
        return 'head'
    if DAYS.match(path):
        return 'days'
    return None


def main() -> None:
    args = sys.argv[1:]
    compare = Path(args[args.index('--compare') + 1]) if '--compare' in args else None
    end = date.today() - timedelta(days=2)  # Search Console lags about two days
    start = end - timedelta(days=13)
    tok = token()

    pages: dict[str, dict] = {}
    for r in query(tok, start, end, ['page']):
        p = path_of(r['keys'][0])
        g = group_of(p)
        if g:
            pages[p] = {'group': g, 'clicks': r['clicks'], 'impressions': r['impressions'], 'position': round(r['position'], 1), 'queries': []}
    for r in query(tok, start, end, ['page', 'query']):
        p = path_of(r['keys'][0])
        if p in pages:
            pages[p]['queries'].append({'q': r['keys'][1], 'impressions': r['impressions'], 'clicks': r['clicks'], 'position': round(r['position'], 1)})
    for v in pages.values():
        v['queries'].sort(key=lambda x: -x['impressions'])
        v['queries'] = v['queries'][:8]

    snap = {'start': start.isoformat(), 'end': end.isoformat(), 'pages': pages}
    OUT.mkdir(parents=True, exist_ok=True)
    out = OUT / f'watch-{end.isoformat()}.json'
    out.write_text(json.dumps(snap, indent=1, ensure_ascii=False))
    old = json.loads(compare.read_text())['pages'] if compare else {}

    print(f'Window {start} to {end}  (saved {out.relative_to(OUT.parent.parent)})')
    for g in ('days', 'head', 'de'):
        rows = sorted((p for p, v in pages.items() if v['group'] == g), key=lambda p: -pages[p]['impressions'])
        print(f'\n## {g}  ({len(rows)} pages)')
        print(f'{"page":58} {"impr":>5} {"clk":>4} {"pos":>6}' + ('   was impr/pos' if old else ''))
        for p in rows:
            v = pages[p]
            prev = old.get(p)
            tail = f'   {prev["impressions"]}/{prev["position"]}' if prev else ('   new' if old else '')
            print(f'{p[:58]:58} {v["impressions"]:5} {v["clicks"]:4} {v["position"]:6}{tail}')


if __name__ == '__main__':
    main()
