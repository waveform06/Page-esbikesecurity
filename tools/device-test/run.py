"""Whole-site device test.
WebKit (WebKitGTK via WebKitWebDriver, same engine family as Safari) at iPhone sizes,
and Chrome in mobile emulation (touch, mobile viewport, Android UA) at Android sizes.
Usage: python3 run.py <base_url> <out_dir>
"""
import json, os, subprocess, sys, time, urllib.request, re

BASE = sys.argv[1].rstrip('/'); OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
JS = open(os.path.join(os.path.dirname(__file__), 'checks.js')).read()
sm = urllib.request.urlopen(BASE + '/sitemap-0.xml').read().decode()
PAGES = [re.sub(r'^https?://[^/]+', '', u) for u in re.findall(r'<loc>([^<]+)', sm)] + ['/404.html']
SHOTS = {'/', '/best/e-bike-locks/', '/how-to-choose/home-security/', '/best/insurance/'}
results = []

IPHONES = [('iPhone SE', 375, 667), ('iPhone 16', 393, 852), ('iPhone 16 Pro Max', 440, 956), ('iPad mini', 744, 1133)]
ANDROIDS = [('Pixel 9', 412, 923, 2.625), ('Galaxy S25', 360, 780, 3), ('Galaxy A16', 384, 832, 2.8125), ('Galaxy Tab S9', 800, 1280, 2)]

def slug(p): return (p.strip('/').replace('/', '_') or 'home').replace('.html', '')

# ---------- WebKit ----------
def webkit():
    from selenium import webdriver
    from selenium.webdriver.webkitgtk.options import Options
    xv = subprocess.Popen(['Xvfb', ':99', '-screen', '0', '1600x1400x24'], stderr=subprocess.DEVNULL); os.environ['DISPLAY'] = ':99'; time.sleep(1.5)
    o = Options(); o.binary_location = ''  # use default MiniBrowser bundled with driver
    try:
        d = webdriver.WebKitGTK(options=o)
    except Exception as e:
        o = Options(); d = webdriver.WebKitGTK(options=o)
    ver = d.capabilities.get('browserVersion')
    for name, w, h in IPHONES:
        d.set_window_size(w, h + 80); time.sleep(0.3)
        for p in PAGES:
            d.get(BASE + p)
            d.execute_script("window.__errs=[];")
            time.sleep(0.15)
            try: d.execute_async_script("const cb=arguments[arguments.length-1]; document.fonts.ready.then(()=>cb(1)); setTimeout(()=>cb(0),3000)")
            except Exception: pass
            r = d.execute_script('return ' + JS)
            results.append({'engine': f'WebKit {ver}', 'device': name, 'size': f'{w}x{h}', 'page': p, **r})
            if p in SHOTS and name in ('iPhone 16', 'iPad mini'): d.save_screenshot(f'{OUT}/webkit_{name.replace(" ", "")}_{slug(p)}.png')
    d.quit(); xv.terminate()

# ---------- Chrome mobile (Android) ----------
def android():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome'); ver = b.version
        for name, w, h, dpr in ANDROIDS:
            ctx = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, is_mobile=True, has_touch=True,
                                user_agent=f'Mozilla/5.0 (Linux; Android 15; {name}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/{ver} Mobile Safari/537.36')
            ctx.add_init_script("window.__errs=[];addEventListener('error',e=>__errs.push(e.message));")
            pg = ctx.new_page(); errs = []; fails = []
            pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
            pg.on('requestfailed', lambda r: fails.append(r.url))
            for p in PAGES:
                errs.clear(); fails.clear()
                resp = pg.goto(BASE + p, wait_until='networkidle'); pg.evaluate('document.fonts.ready')
                r = pg.evaluate(JS)
                if errs: r['problems'].append('console errors: ' + ' | '.join(errs[:3]))
                if fails: r['problems'].append('failed requests: ' + ' | '.join(fails[:3]))
                if p != '/404.html' and resp.status != 200: r['problems'].append(f'HTTP {resp.status}')
                # tap a legend item / nav chip actually navigates
                results.append({'engine': f'Chrome {ver} (Android mobile mode)', 'device': name, 'size': f'{w}x{h}', 'page': p, **r})
                if p in SHOTS and name in ('Pixel 9', 'Galaxy S25'): pg.screenshot(path=f'{OUT}/android_{name.replace(" ", "")}_{slug(p)}.png')
            # Touch interaction checks on home
            pg.goto(BASE + '/')
            with pg.expect_navigation(): pg.tap('.legend a >> nth=0')
            results.append({'engine': f'Chrome {ver}', 'device': name, 'size': f'{w}x{h}', 'page': 'tap: legend item 1', 'problems': [] if '/best/e-bike-locks/' in pg.url else [f'tap went to {pg.url}'], 'facts': {}})
            ctx.close()
        b.close()

which = sys.argv[3] if len(sys.argv) > 3 else 'both'
if which in ('both', 'webkit'): webkit()
if which in ('both', 'android'): android()
json.dump(results, open(f'{OUT}/results_{which}.json', 'w'), indent=1)
bad = [r for r in results if r['problems']]
print(f'{len(results)} page-device checks, {len(bad)} with problems')
for r in bad: print(r['engine'][:14], r['device'], r['page'], '->', '; '.join(r['problems']))
