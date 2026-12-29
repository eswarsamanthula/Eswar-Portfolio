"""Local cold-load startup and payload budgets. Run with: python tests/performance.py"""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from statistics import median
import argparse, json, threading, time
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BUDGETS = {
    'html_bytes': 45000,
    'css_bytes': 25000,
    'js_bytes': 20000,
    'requests': 24,
    'ready_p75_ms': 1500,
    'lcp_p75_ms': 1800,
}
FAST_4G = {'offline': False, 'latency': 20, 'downloadThroughput': 4 * 1024 * 1024 / 8, 'uploadThroughput': 3 * 1024 * 1024 / 8}

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def p75(values):
    values = sorted(values)
    return values[min(len(values) - 1, int(round(0.75 * (len(values) - 1))))]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--runs', type=int, default=5)
    parser.add_argument('--out', type=Path)
    args = parser.parse_args()

    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    ready_expr = "!!document.querySelector('.theme')?.onclick"
    init = """
      window.__lcp = 0;
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) window.__lcp = entry.startTime;
      }).observe({type: 'largest-contentful-paint', buffered: true});
    """
    runs = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(channel='chrome', headless=True)
            for _ in range(args.runs):
                context = browser.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
                page = context.new_page()
                page.add_init_script(init)
                cdp = context.new_cdp_session(page)
                cdp.send('Network.enable')
                cdp.send('Network.setCacheDisabled', {'cacheDisabled': True})
                cdp.send('Network.emulateNetworkConditions', FAST_4G)
                started = time.perf_counter()
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_function(ready_expr, timeout=30000)
                ready = (time.perf_counter() - started) * 1000
                page.wait_for_timeout(800)
                data = page.evaluate("""() => ({
                  lcp: window.__lcp,
                  resources: performance.getEntriesByType('resource').map(r => r.name),
                  media: performance.getEntriesByType('resource').filter(r => /mp4|webm/.test(r.name)).length
                })""")
                runs.append({'ready': round(ready), 'lcp': round(data['lcp']), 'requests': len(data['resources']) + 1, 'media': data['media']})
                context.close()
            browser.close()
    finally:
        server.shutdown()

    result = {
        'url': 'local static preview',
        'budgets': BUDGETS,
        'payload': {
            'html_bytes': (ROOT / 'index.html').stat().st_size,
            'css_bytes': (ROOT / 'src/styles/main.css').stat().st_size,
            'js_bytes': (ROOT / 'src/utils/main.js').stat().st_size,
        },
        'runs': runs,
        'summary': {
            'ready_p50_ms': round(median(r['ready'] for r in runs)),
            'ready_p75_ms': round(p75([r['ready'] for r in runs])),
            'lcp_p75_ms': round(p75([r['lcp'] for r in runs])),
            'requests': max(r['requests'] for r in runs),
            'media_requests': sum(r['media'] for r in runs),
        },
    }
    print(json.dumps(result, indent=2))
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
    failures = [f'{key} {result["payload"][key]} > {limit}' for key, limit in BUDGETS.items() if key in result['payload'] and result['payload'][key] > limit]
    for key in ('requests', 'ready_p75_ms', 'lcp_p75_ms'):
        if result['summary'][key] > BUDGETS[key]:
            failures.append(f'{key} {result["summary"][key]} > {BUDGETS[key]}')
    if result['summary']['media_requests']:
        failures.append('video fetched during initial load')
    if failures:
        raise SystemExit('Performance budget exceeded: ' + '; '.join(failures))
    print('Performance budgets met')

if __name__ == '__main__':
    main()
