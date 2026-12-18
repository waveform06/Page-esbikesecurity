"""Whole-site test in WebKit (WebKitGTK 2.52, the engine family Safari uses) at iPhone and iPad widths.
Run with /usr/bin/python3.12 under Xvfb. Usage: webkit_run.py <base_url> <out_dir>
"""
import gi, json, os, re, sys, urllib.request
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
from gi.repository import Gtk, GLib, WebKit2

BASE = sys.argv[1].rstrip('/'); OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'checks.js')).read().strip()
sm = urllib.request.urlopen(BASE + '/sitemap-0.xml').read().decode()
PAGES = [re.sub(r'^https?://[^/]+', '', u) for u in re.findall(r'<loc>([^<]+)', sm)] + ['/404.html']
SHOTS = {'/', '/best/e-bike-locks/', '/how-to-choose/home-security/', '/best/insurance/'}
DEVICES = [('iPhone SE', 375, 667), ('iPhone 16', 393, 852), ('iPhone 16 Pro Max', 440, 956), ('iPad mini', 744, 1133), ('MacBook', 1280, 800)]
UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
VER = f'{WebKit2.get_major_version()}.{WebKit2.get_minor_version()}.{WebKit2.get_micro_version()}'

ucm = WebKit2.UserContentManager()
ucm.add_script(WebKit2.UserScript.new("window.__errs=[];addEventListener('error',e=>__errs.push(e.message||'error'));",
    WebKit2.UserContentInjectedFrames.TOP_FRAME, WebKit2.UserScriptInjectionTime.START, None, None))
wv = WebKit2.WebView.new_with_user_content_manager(ucm)
wv.get_settings().set_user_agent(UA)
win = Gtk.Window(); win.add(wv)
jobs = [(d, p) for d in DEVICES for p in PAGES]; results = []; state = {}

def slug(p): return (p.strip('/').replace('/', '_') or 'home').replace('.html', '')

def next_job():
    if not jobs: Gtk.main_quit(); return False
    (name, w, h), p = jobs.pop(0); state.update(name=name, w=w, h=h, p=p)
    win.resize(w, h); wv.set_size_request(w, h)
    wv.load_uri(BASE + p); return False

def on_load(view, ev):
    if ev == WebKit2.LoadEvent.FINISHED: GLib.timeout_add(700, evaluate)

def evaluate():
    wv.evaluate_javascript('JSON.stringify(' + JS.rstrip(';') + ')', -1, None, None, None, on_result); return False

def on_result(view, res):
    try: r = json.loads(view.evaluate_javascript_finish(res).to_string())
    except Exception as e: r = {'problems': [f'evaluate failed: {e}'], 'facts': {}}
    results.append({'engine': f'WebKit {VER}', 'device': state['name'], 'size': f"{state['w']}x{state['h']}", 'page': state['p'], **r})
    if state['p'] in SHOTS and state['name'] in ('iPhone 16', 'iPad mini', 'MacBook'):
        view.get_snapshot(WebKit2.SnapshotRegion.FULL_DOCUMENT, WebKit2.SnapshotOptions.NONE, None, on_shot, f"{OUT}/webkit_{state['name'].replace(' ', '')}_{slug(state['p'])}.png")
    else: GLib.idle_add(next_job)

def on_shot(view, res, path):
    try: view.get_snapshot_finish(res).write_to_png(path)
    except Exception as e: print('snapshot failed', path, e)
    GLib.idle_add(next_job)

wv.connect('load-changed', on_load)
win.show_all(); GLib.idle_add(next_job)
GLib.timeout_add_seconds(900, lambda: (print('TIMEOUT'), Gtk.main_quit()))
Gtk.main()
json.dump(results, open(f'{OUT}/results_webkit.json', 'w'), indent=1)
bad = [r for r in results if r['problems']]
print(f'WebKit {VER}: {len(results)} page-device checks, {len(bad)} with problems')
for r in bad: print(r['device'], r['page'], '->', '; '.join(r['problems']))
